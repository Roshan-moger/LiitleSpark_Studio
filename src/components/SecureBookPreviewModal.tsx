import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Lock,
  ShieldCheck,
  ZoomIn,
  ZoomOut,
  ExternalLink,
  AlertTriangle,
} from 'lucide-react';
import type { ProductItem } from '../data/products';
import { formatPrice, type Currency } from '../utils/format';

interface SecureBookPreviewModalProps {
  product: ProductItem | null;
  currency: Currency;
  onClose: () => void;
  onMissingLink: (product: ProductItem) => void;
}

/**
 * Protected "Look Inside" Book Viewer:
 * - Serves ONLY low-res pixel-watermarked sample preview images (never the paid full PDF).
 * - Adds a second dynamic HTML diagonal watermark layer on top.
 * - Disables right-click context menu, drag/save, text selection, Ctrl/Cmd+S, Ctrl/Cmd+P, Ctrl/Cmd+U.
 * - Blocks browser print dialog via `@media print`.
 */
export default function SecureBookPreviewModal({
  product,
  currency,
  onClose,
  onMissingLink,
}: SecureBookPreviewModalProps) {
  const [pageIdx, setPageIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [warning, setWarning] = useState<string | null>(null);

  const showWarning = useCallback((msg: string) => {
    setWarning(msg);
    setTimeout(() => setWarning((curr) => (curr === msg ? null : curr)), 2600);
  }, []);

  useEffect(() => {
    setPageIdx(0);
    setZoomed(false);
  }, [product?.id]);

  // Keyboard navigation + anti-save / anti-print shortcuts
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setDirection(1);
        setPageIdx((i) => Math.min(product.previewPages.length - 1, i + 1));
      }
      if (e.key === 'ArrowLeft') {
        setDirection(-1);
        setPageIdx((i) => Math.max(0, i - 1));
      }
      if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'u'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        showWarning('Preview pages are protected — purchase the PDF to download & print.');
      }
      if (e.key === 'PrintScreen') {
        showWarning('Screenshots of protected previews are discouraged.');
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose, showWarning]);

  if (!product) return null;

  const pages = product.previewPages;
  const current = pages[pageIdx] ?? pages[0];
  const isFree = product.priceInr === 0;

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(pages.length - 1, next));
    if (clamped === pageIdx) return;
    setDirection(clamped > pageIdx ? 1 : -1);
    setPageIdx(clamped);
    setZoomed(false);
  };

  const handleBuy = () => {
    if (product.buyUrl && product.buyUrl.trim().length > 4) {
      window.open(product.buyUrl, '_blank', 'noopener,noreferrer');
    } else {
      onMissingLink(product);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="protected-modal fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-[#0F1521]/88 backdrop-blur-md protected-surface"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onContextMenu={(e) => {
          e.preventDefault();
          showWarning('Downloading preview pages is disabled — view only.');
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 18 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl max-h-[95vh] bg-[#141B29] rounded-3xl border border-[#C49C56]/45 shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Top Bar */}
          <div className="px-4 sm:px-6 py-3.5 bg-[#0E1420] border-b border-[#C49C56]/25 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-[#E2C78E] uppercase">
                <Lock className="w-3 h-3" />
                Protected Look Inside · View Only (No Download)
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white truncate">
                {product.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setZoomed((z) => !z)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                title={zoomed ? 'Zoom Out' : 'Zoom In'}
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Close Preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Protection Warning Toast */}
          <AnimatePresence>
            {warning && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="absolute top-16 left-1/2 -translate-x-1/2 z-30 bg-[#C49C56] text-[#141B29] text-xs font-bold px-4 py-2 rounded-full shadow-xl flex items-center gap-2"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                {warning}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Center Interactive Flip-Book Stage */}
          <div className="relative flex-1 min-h-[340px] sm:min-h-[460px] bg-gradient-to-b from-[#1B2436] to-[#111722] flex items-center justify-center overflow-auto p-4 sm:p-6">
            {/* Prev Arrow */}
            <button
              onClick={() => go(pageIdx - 1)}
              disabled={pageIdx === 0}
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-[#141B29]/90 border border-[#C49C56]/50 text-[#E2C78E] hover:bg-[#C49C56] hover:text-[#141B29] disabled:opacity-25 disabled:cursor-not-allowed transition-all shadow-lg cursor-pointer"
              aria-label="Previous Page"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Next Arrow */}
            <button
              onClick={() => go(pageIdx + 1)}
              disabled={pageIdx === pages.length - 1}
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-[#141B29]/90 border border-[#C49C56]/50 text-[#E2C78E] hover:bg-[#C49C56] hover:text-[#141B29] disabled:opacity-25 disabled:cursor-not-allowed transition-all shadow-lg cursor-pointer"
              aria-label="Next Page"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Flip Page Card */}
            <div className="relative flex items-center justify-center perspective-[1200px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`${product.id}-${pageIdx}`}
                  custom={direction}
                  initial={{ opacity: 0, rotateY: direction > 0 ? 18 : -18, x: direction > 0 ? 45 : -45, scale: 0.96 }}
                  animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: direction > 0 ? -18 : 18, x: direction > 0 ? -45 : 45, scale: 0.96 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative bg-white rounded-lg shadow-[0_28px_80px_rgba(0,0,0,0.55)] overflow-hidden transition-transform duration-300 ${
                    zoomed ? 'scale-125 sm:scale-150 my-16' : 'scale-100'
                  }`}
                >
                  {/* Protected Low-Res Watermarked Preview */}
                  <img
                    src={current.src}
                    alt={current.label}
                    draggable={false}
                    className="block max-h-[58vh] w-auto object-contain select-none pointer-events-none"
                  />

                  {/* Transparent Shield + Secondary Live Diagonal Watermark */}
                  <div
                    className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
                    onContextMenu={(e) => {
                      e.preventDefault();
                      showWarning('Protected preview — download blocked.');
                    }}
                    onDragStart={(e) => e.preventDefault()}
                  >
                    <div className="-rotate-24 text-center opacity-20 select-none pointer-events-none whitespace-nowrap">
                      <div className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.2em] text-[#141B29]">
                        LITTLESPARK STUDIO
                      </div>
                      <div className="text-[11px] font-extrabold tracking-[0.35em] text-[#141B29] mt-1">
                        VIEW ONLY · DO NOT COPY
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="px-4 py-2.5 bg-[#101622] border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {pages.map((pg, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className={`shrink-0 flex flex-col items-center gap-1 rounded-lg p-1 border transition-all cursor-pointer ${
                  i === pageIdx
                    ? 'border-[#C49C56] bg-[#C49C56]/15 scale-105'
                    : 'border-white/10 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={pg.src}
                  alt={pg.label}
                  draggable={false}
                  className="h-12 w-9 object-cover rounded-xs pointer-events-none"
                />
                <span className="text-[9px] font-semibold text-white/80 max-w-[54px] truncate">
                  {i + 1}. {pg.label.split('·')[0].trim()}
                </span>
              </button>
            ))}
          </div>

          {/* Footer Action Bar */}
          <div className="px-4 sm:px-6 py-3.5 bg-[#0E1420] border-t border-[#C49C56]/25 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-white/75">
              <ShieldCheck className="w-4 h-4 text-[#E2C78E] shrink-0" />
              <span>
                Sample <strong className="text-white">{pageIdx + 1}</strong> of{' '}
                <strong className="text-white">{pages.length}</strong> ({current.label}) ·{' '}
                <span className="hidden sm:inline text-[#E2C78E]">
                  Full purchase removes all watermarks!
                </span>
              </span>
            </div>

            <button
              onClick={handleBuy}
              className="inline-flex items-center gap-2 bg-[#C49C56] hover:bg-[#D5AF69] text-[#141B29] text-xs sm:text-sm font-extrabold px-5 py-2.5 rounded-full shadow-lg transition-all cursor-pointer"
            >
              {isFree
                ? 'Unlock Full Clean Free PDF'
                : `Buy Clean Printable PDF · ${formatPrice(product.priceInr, product.priceUsd, currency)}`}
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
