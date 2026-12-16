import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const DB_NAME = 'jee_digital_book_studio_db';
const DB_VERSION = 1;
const STORE_NAME = 'pdfs';

interface StoredPdfRecord {
  key: string;
  fileName: string;
  numPages?: number;
  data: ArrayBuffer;
  updatedAt: number;
}

export interface PdfLoadStatus {
  assetKey: string;
  loaded: boolean;
  fileName: string;
  numPages: number;
  loading: boolean;
  loadProgress?: string;
  cachedOffline: boolean;
  error: string | null;
}

interface ChunkManifest {
  fileName?: string;
  totalBytes: number;
  parts: Array<{ file: string; bytes: number }>;
}

type Listener = (status: PdfLoadStatus) => void;

function openPdfDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('IndexedDB open error'));
  });
}

async function idbGetPdf(key: string): Promise<StoredPdfRecord | null> {
  try {
    const db = await openPdfDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as StoredPdfRecord | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function idbPutPdf(record: StoredPdfRecord): Promise<void> {
  try {
    const db = await openPdfDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(record);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Ignore storage quota errors gracefully
  }
}

async function idbDeletePdf(key: string): Promise<void> {
  try {
    const db = await openPdfDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Ignore
  }
}

class PdfEngineManager {
  private doc: pdfjsLib.PDFDocumentProxy | null = null;
  private loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;
  private docKey = 0;
  private activeAssetKey = '';
  private inflightEnsure: Promise<void> | null = null;
  private pageCache = new Map<string, Promise<HTMLCanvasElement>>();
  private listeners = new Set<Listener>();
  private status: PdfLoadStatus = {
    assetKey: '',
    loaded: false,
    fileName: '',
    numPages: 0,
    loading: false,
    loadProgress: undefined,
    cachedOffline: false,
    error: null,
  };

  getStatus(): PdfLoadStatus {
    return this.status;
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.status);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(next: Partial<PdfLoadStatus>) {
    this.status = { ...this.status, ...next };
    for (const fn of this.listeners) {
      fn(this.status);
    }
  }

  private async fetchPdfViaManifest(manifestUrl: string): Promise<ArrayBuffer> {
    const res = await fetch(manifestUrl);
    if (!res.ok) {
      throw new Error(`PDF manifest fetch failed (${res.status})`);
    }
    const manifest = (await res.json()) as ChunkManifest;
    const baseDir = manifestUrl.slice(0, manifestUrl.lastIndexOf('/') + 1);
    const assembled = new Uint8Array(manifest.totalBytes);
    let offset = 0;

    for (let i = 0; i < manifest.parts.length; i++) {
      const part = manifest.parts[i];
      this.emit({ loadProgress: `Downloading offline PDF part ${i + 1} of ${manifest.parts.length}...` });
      const partRes = await fetch(`${baseDir}${part.file}`);
      if (!partRes.ok) {
        throw new Error(`PDF chunk ${i + 1} fetch failed (${partRes.status})`);
      }
      const partBytes = new Uint8Array(await partRes.arrayBuffer());
      assembled.set(partBytes, offset);
      offset += partBytes.byteLength;
    }

    return assembled.buffer;
  }

  private async fetchPdfSingleOrRange(url: string): Promise<ArrayBuffer> {
    const res = await fetch(url);
    if (res.ok) {
      return res.arrayBuffer();
    }

    // If proxy rejected large single GET (e.g. 500/413 >32 MiB), probe HEAD/Range and fetch in 8 MiB slices
    const headRes = await fetch(url, { method: 'HEAD' });
    const totalLen = Number(headRes.headers.get('content-length') || 0);
    if (!headRes.ok || !totalLen) {
      throw new Error(`PDF fetch failed (${res.status})`);
    }

    const sliceSize = 8 * 1024 * 1024;
    const assembled = new Uint8Array(totalLen);
    const totalParts = Math.ceil(totalLen / sliceSize);
    for (let start = 0, partIdx = 0; start < totalLen; start += sliceSize, partIdx++) {
      const end = Math.min(start + sliceSize - 1, totalLen - 1);
      this.emit({ loadProgress: `Downloading offline PDF part ${partIdx + 1} of ${totalParts}...` });
      const rangeRes = await fetch(url, { headers: { Range: `bytes=${start}-${end}` } });
      if (!rangeRes.ok) {
        throw new Error(`PDF fetch failed (${rangeRes.status})`);
      }
      const chunk = new Uint8Array(await rangeRes.arrayBuffer());
      assembled.set(chunk, start);
    }
    return assembled.buffer;
  }

  /**
   * Ensures the requested book's PDF is loaded (IndexedDB first -> chunk manifest / bundledUrl -> cache).
   */
  async ensureBookPdf(
    assetKey: string,
    bundledUrl?: string,
    label = 'Book.pdf',
    bundledManifestUrl?: string
  ): Promise<void> {
    if (!assetKey) return;
    if (this.status.loaded && this.activeAssetKey === assetKey) {
      return;
    }
    if (this.inflightEnsure && this.activeAssetKey === assetKey) {
      return this.inflightEnsure;
    }

    this.activeAssetKey = assetKey;
    const task = (async () => {
      this.emit({ assetKey, loading: true, loadProgress: 'Checking offline cache...', error: null });

      const cached = await idbGetPdf(assetKey);
      if (cached && cached.data.byteLength > 0) {
        await this.loadFromBytes(new Uint8Array(cached.data.slice(0)), cached.fileName, assetKey, true);
        return;
      }

      if (!bundledManifestUrl && !bundledUrl) {
        this.emit({
          assetKey,
          loaded: false,
          loading: false,
          loadProgress: undefined,
          cachedOffline: false,
          fileName: '',
          numPages: 0,
          error: null,
        });
        return;
      }

      try {
        const buffer = bundledManifestUrl
          ? await this.fetchPdfViaManifest(bundledManifestUrl)
          : await this.fetchPdfSingleOrRange(bundledUrl!);

        this.emit({ loadProgress: 'Saving PDF to IndexedDB offline storage...' });
        await idbPutPdf({
          key: assetKey,
          fileName: label,
          data: buffer,
          updatedAt: Date.now(),
        });
        await this.loadFromBytes(new Uint8Array(buffer.slice(0)), label, assetKey, true);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unable to auto-load PDF.';
        this.emit({
          assetKey,
          loading: false,
          loadProgress: undefined,
          loaded: false,
          cachedOffline: false,
          error: message,
        });
      }
    })();

    this.inflightEnsure = task.finally(() => {
      if (this.inflightEnsure === task) {
        this.inflightEnsure = null;
      }
    });

    return this.inflightEnsure;
  }

  async loadFromFile(file: File, assetKey = 'custom-pdf'): Promise<number> {
    this.activeAssetKey = assetKey;
    this.emit({ assetKey, loading: true, loadProgress: 'Reading PDF file...', error: null });
    try {
      const buffer = await file.arrayBuffer();
      await idbPutPdf({
        key: assetKey,
        fileName: file.name,
        data: buffer,
        updatedAt: Date.now(),
      });
      await this.loadFromBytes(new Uint8Array(buffer.slice(0)), file.name, assetKey, true);
      return this.status.numPages;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to read PDF file.';
      this.emit({
        assetKey,
        loading: false,
        loadProgress: undefined,
        loaded: false,
        cachedOffline: false,
        error: message,
      });
      return 0;
    }
  }

  async loadFromUrl(
    url: string,
    label = 'SKC Physics Crush Class 12.pdf',
    assetKey = 'skc-physics-12',
    manifestUrl?: string
  ): Promise<void> {
    this.activeAssetKey = assetKey;
    this.emit({ assetKey, loading: true, loadProgress: 'Downloading PDF...', error: null });
    try {
      const buffer = manifestUrl
        ? await this.fetchPdfViaManifest(manifestUrl)
        : await this.fetchPdfSingleOrRange(url);
      this.emit({ loadProgress: 'Saving PDF to IndexedDB...' });
      await idbPutPdf({
        key: assetKey,
        fileName: label,
        data: buffer,
        updatedAt: Date.now(),
      });
      await this.loadFromBytes(new Uint8Array(buffer.slice(0)), label, assetKey, true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to load bundled PDF.';
      this.emit({
        assetKey,
        loading: false,
        loadProgress: undefined,
        loaded: false,
        cachedOffline: false,
        error: message,
      });
    }
  }

  private async loadFromBytes(
    data: Uint8Array,
    fileName: string,
    assetKey: string,
    cachedOffline: boolean
  ): Promise<void> {
    if (this.doc) {
      await this.doc.cleanup();
      this.doc = null;
    }
    if (this.loadingTask) {
      await this.loadingTask.destroy();
      this.loadingTask = null;
    }
    this.pageCache.clear();
    this.docKey += 1;

    const loadingTask = pdfjsLib.getDocument({ data });
    this.loadingTask = loadingTask;
    const pdfDoc = await loadingTask.promise;
    this.doc = pdfDoc;
    this.activeAssetKey = assetKey;
    this.emit({
      assetKey,
      loaded: true,
      loading: false,
      fileName,
      numPages: pdfDoc.numPages,
      cachedOffline,
      error: null,
    });
  }

  async clear(removeFromOfflineCache = false): Promise<void> {
    const keyToRemove = this.activeAssetKey;
    if (this.doc) {
      await this.doc.cleanup();
      this.doc = null;
    }
    if (this.loadingTask) {
      await this.loadingTask.destroy();
      this.loadingTask = null;
    }
    if (removeFromOfflineCache && keyToRemove) {
      await idbDeletePdf(keyToRemove);
    }
    this.pageCache.clear();
    this.docKey += 1;
    this.activeAssetKey = '';
    this.emit({
      assetKey: '',
      loaded: false,
      loading: false,
      fileName: '',
      numPages: 0,
      cachedOffline: false,
      error: null,
    });
  }

  private async renderFullPage(pageNumber: number, renderScale = 2.0): Promise<HTMLCanvasElement> {
    if (!this.doc) {
      throw new Error('No PDF linked.');
    }
    if (pageNumber < 1 || pageNumber > this.doc.numPages) {
      throw new Error(`Page ${pageNumber} out of range (1–${this.doc.numPages}).`);
    }

    const cacheKey = `${this.docKey}:${pageNumber}:${renderScale}`;
    const cached = this.pageCache.get(cacheKey);
    if (cached) return cached;

    const task = (async () => {
      const page = await this.doc!.getPage(pageNumber);
      const viewport = page.getViewport({ scale: renderScale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas 2D context unavailable');
      await page.render({ canvasContext: ctx, viewport, canvas }).promise;
      return canvas;
    })();

    // Cap cache at 24 rendered pages to protect mobile memory
    if (this.pageCache.size > 24) {
      const oldestKey = this.pageCache.keys().next().value;
      if (oldestKey) this.pageCache.delete(oldestKey);
    }

    this.pageCache.set(cacheKey, task);
    return task;
  }

  async drawFullPageToCanvas(
    targetCanvas: HTMLCanvasElement,
    pageNumber: number,
    scale = 1.6
  ): Promise<{ width: number; height: number }> {
    const fullPage = await this.renderFullPage(pageNumber, scale);
    targetCanvas.width = fullPage.width;
    targetCanvas.height = fullPage.height;
    const ctx = targetCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, fullPage.width, fullPage.height);
      ctx.drawImage(fullPage, 0, 0);
    }
    return { width: fullPage.width, height: fullPage.height };
  }

  /**
   * Crops normalized [ymin, xmin, ymax, xmax] (0-1000) region onto targetCanvas.
   */
  async drawCropToCanvas(
    targetCanvas: HTMLCanvasElement,
    pageNumber: number,
    box: [number, number, number, number],
    highRes = false
  ): Promise<{ width: number; height: number }> {
    const scale = highRes ? 2.6 : 2.0;
    const fullPage = await this.renderFullPage(pageNumber, scale);

    const [ymin, xmin, ymax, xmax] = box;
    const sx = Math.max(0, Math.floor((xmin / 1000) * fullPage.width));
    const sy = Math.max(0, Math.floor((ymin / 1000) * fullPage.height));
    const sw = Math.max(16, Math.min(fullPage.width - sx, Math.ceil(((xmax - xmin) / 1000) * fullPage.width)));
    const sh = Math.max(16, Math.min(fullPage.height - sy, Math.ceil(((ymax - ymin) / 1000) * fullPage.height)));

    targetCanvas.width = sw;
    targetCanvas.height = sh;
    const ctx = targetCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, sw, sh);
      ctx.drawImage(fullPage, sx, sy, sw, sh, 0, 0, sw, sh);
    }

    return { width: sw, height: sh };
  }
}

export const pdfEngine = new PdfEngineManager();
