import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, X, FileImage, Sparkles } from 'lucide-react';
import { DiagramRef } from '../types/book';
import { pdfEngine, PdfLoadStatus } from '../utils/pdfEngine';

interface DiagramViewerProps {
  diagram: DiagramRef;
}

export const DiagramViewer: React.FC<DiagramViewerProps> = ({ diagram }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const zoomCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [pdfStatus, setPdfStatus] = useState<PdfLoadStatus>(pdfEngine.getStatus());
  const [preferSvg, setPreferSvg] = useState(false);
  const [cropReady, setCropReady] = useState(false);
  const [cropError, setCropError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    return pdfEngine.subscribe(setPdfStatus);
  }, []);

  const hasSvgFallback = Boolean(diagram.fallbackSvg && diagram.fallbackSvg.trim().length > 0);
  const showPdfCrop = pdfStatus.loaded && (!preferSvg || !hasSvgFallback) && diagram.page <= pdfStatus.numPages;

  useEffect(() => {
    let active = true;
    if (!showPdfCrop || !canvasRef.current) {
      setCropReady(false);
      return;
    }

    setCropError(false);
    pdfEngine
      .drawCropToCanvas(canvasRef.current, diagram.page, diagram.box, false)
      .then(() => {
        if (active) setCropReady(true);
      })
      .catch(() => {
        if (active) {
          setCropError(true);
          setCropReady(false);
        }
      });

    return () => {
      active = false;
    };
  }, [showPdfCrop, diagram.page, diagram.box, pdfStatus.assetKey]);

  useEffect(() => {
    if (!lightboxOpen || !showPdfCrop || !zoomCanvasRef.current) return;
    pdfEngine.drawCropToCanvas(zoomCanvasRef.current, diagram.page, diagram.box, true).catch(() => {});
  }, [lightboxOpen, showPdfCrop, diagram.page, diagram.box]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const kindLabel =
    diagram.kind === 'meme'
      ? 'Book Meme / Box'
      : diagram.kind === 'graph'
      ? 'Graph'
      : diagram.kind === 'question'
      ? 'Question Figure'
      : diagram.kind === 'solution'
      ? 'Solution Figure'
      : diagram.kind === 'dabba'
      ? 'Kaam Ka Dabba'
      : 'Figure';

  return (
    <>
      <figure className="my-3 rounded-xl border border-stone-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-900/75 overflow-hidden shadow-xs">
        <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-stone-100 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/90 text-xs">
          <div className="flex items-center gap-2 min-w-0 text-stone-600 dark:text-slate-300">
            <FileImage className="w-3.5 h-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
            <span className="truncate font-medium">{diagram.caption}</span>
            <span className="text-stone-400 dark:text-slate-500 shrink-0">
              · {kindLabel} · PDF p. {diagram.page}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {pdfStatus.loaded && hasSvgFallback && diagram.page <= pdfStatus.numPages && (
              <button
                type="button"
                onClick={() => setPreferSvg((v) => !v)}
                className="px-2 py-1 rounded-md text-[11px] font-medium text-stone-600 dark:text-slate-300 hover:bg-stone-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                title={preferSvg ? 'Switch to Book PDF Screenshot' : 'Switch to Clean Vector SVG'}
              >
                {preferSvg ? 'PDF Crop' : 'Vector SVG'}
              </button>
            )}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/60 transition-colors cursor-pointer"
              aria-label="Zoom screenshot"
            >
              <Maximize2 className="w-3 h-3" />
              <span className="hidden sm:inline">Zoom</span>
            </button>
          </div>
        </div>

        <div
          onClick={() => setLightboxOpen(true)}
          className="relative p-3 flex items-center justify-center bg-white dark:bg-slate-950/40 cursor-zoom-in min-h-[100px]"
        >
          {showPdfCrop && !cropError ? (
            <div className="w-full flex flex-col items-center">
              <canvas
                ref={canvasRef}
                className={`max-w-full h-auto max-h-96 rounded-md border border-stone-100 dark:border-slate-800 transition-opacity duration-200 ${
                  cropReady ? 'opacity-100' : 'opacity-35'
                }`}
              />
              {!cropReady && (
                <span className="mt-1.5 text-[11px] text-stone-500 dark:text-slate-400">
                  Cropping PDF page {diagram.page}...
                </span>
              )}
            </div>
          ) : hasSvgFallback ? (
            <div
              className="w-full max-w-[380px] mx-auto [&>svg]:w-full [&>svg]:h-auto rounded-lg dark:bg-white/95 dark:p-2"
              dangerouslySetInnerHTML={{ __html: diagram.fallbackSvg! }}
            />
          ) : (
            <div className="py-6 px-4 text-center text-xs text-stone-500 dark:text-slate-400 flex flex-col items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>
                {pdfStatus.loading
                  ? pdfStatus.loadProgress || `Caching textbook PDF for offline screenshots (Page ${diagram.page})...`
                  : `PDF Page ${diagram.page} screenshot — link PDF in Book Overview if offline cache was cleared.`}
              </span>
            </div>
          )}
        </div>
      </figure>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] bg-white dark:bg-slate-900 rounded-2xl border border-stone-200 dark:border-slate-700 shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-stone-200 dark:border-slate-800">
              <div>
                <h4 className="font-semibold text-sm text-stone-900 dark:text-slate-100">
                  {diagram.caption}
                </h4>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  {showPdfCrop && !cropError
                    ? `Original Book Screenshot · PDF Page ${diagram.page}`
                    : 'Vector Diagram Fallback'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-2 rounded-lg text-stone-600 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close zoom modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 overflow-auto flex-1 flex items-center justify-center bg-stone-50 dark:bg-slate-950">
              {showPdfCrop && !cropError ? (
                <canvas ref={zoomCanvasRef} className="max-w-full h-auto rounded-lg shadow-md bg-white" />
              ) : hasSvgFallback ? (
                <div
                  className="w-full max-w-2xl [&>svg]:w-full [&>svg]:h-auto bg-white p-4 rounded-xl shadow-sm"
                  dangerouslySetInnerHTML={{ __html: diagram.fallbackSvg! }}
                />
              ) : null}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
