import React, { useState } from 'react';
import { Smartphone, Download, X, WifiOff, Share2, MoreVertical } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../utils/usePWAInstall';

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          isInstallable
            ? 'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors cursor-pointer min-h-[44px]'
            : 'inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[44px]'
        }
        title={isInstallable ? 'Install as Android WebAPK / Desktop App' : 'Install as App (WebAPK)'}
      >
        {isInstallable ? (
          <Download className="w-4 h-4 shrink-0" />
        ) : (
          <Smartphone className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
        )}
        <span className={compact ? 'hidden sm:inline' : ''}>
          {isInstallable ? 'Install App' : 'Get App'}
        </span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-stone-200 dark:border-slate-700 bg-[#fbf9f5] dark:bg-slate-900 p-6 shadow-2xl text-stone-900 dark:text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="JEE Studio Icon"
                  className="w-12 h-12 rounded-xl shadow-sm shrink-0"
                />
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug">
                    Install JEE Studio (WebAPK)
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-slate-400">
                    Works offline with standalone full-screen app icon
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-200/70 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close install guide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="mt-4 space-y-2.5 rounded-xl bg-white dark:bg-slate-800/70 border border-stone-200 dark:border-slate-700 p-4 text-sm">
                <p className="font-semibold text-stone-900 dark:text-slate-100">
                  On iPhone / iPad (Safari):
                </p>
                <p className="flex items-center gap-2 text-stone-600 dark:text-slate-300">
                  <Share2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>1. Tap the <strong>Share</strong> icon in Safari.</span>
                </p>
                <p className="text-stone-600 dark:text-slate-300 pl-6">
                  2. Scroll down and tap <strong>Add to Home Screen</strong>.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-2.5 rounded-xl bg-white dark:bg-slate-800/70 border border-stone-200 dark:border-slate-700 p-4 text-sm">
                <p className="font-semibold text-stone-900 dark:text-slate-100">
                  {isAndroid ? 'On Android (Chrome / Edge):' : 'On Android / Desktop Browser:'}
                </p>
                <p className="flex items-start gap-2 text-stone-600 dark:text-slate-300">
                  <MoreVertical className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    1. Open your deployed Cloudflare URL in <strong>Chrome</strong> and tap the browser menu (<strong>⋮</strong>).
                  </span>
                </p>
                <p className="text-stone-600 dark:text-slate-300 pl-6">
                  2. Tap <strong>Install app</strong> (or <strong>Add to Home screen → Install</strong>). Android automatically builds and installs a native <strong>WebAPK</strong>!
                </p>
                <p className="text-xs text-stone-500 dark:text-slate-400 pt-1">
                  If you also need a shareable <code>.apk</code> file, paste your Cloudflare URL into <strong>pwabuilder.com</strong> to package it cleanly.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full rounded-xl bg-blue-700 hover:bg-blue-800 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg border border-amber-400/40">
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Offline Mode — Cached books &amp; PDFs active</span>
    </div>
  );
};
