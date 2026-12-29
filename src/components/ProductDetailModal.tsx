import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, ExternalLink, CheckCircle2, FileText, ShieldCheck } from 'lucide-react';
import type { ProductItem } from '../data/products';
import { formatPrice, type Currency } from '../utils/format';

interface ProductDetailModalProps {
  product: ProductItem | null;
  currency: Currency;
  onClose: () => void;
  onLookInside: (product: ProductItem) => void;
  onMissingLink: (product: ProductItem) => void;
}

export default function ProductDetailModal({
  product,
  currency,
  onClose,
  onLookInside,
  onMissingLink,
}: ProductDetailModalProps) {
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    setImgIdx(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const isFree = product.priceInr === 0;
  const isComingSoon = product.status === 'coming-soon';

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
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-45 bg-[#0F1521]/78 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 no-print"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#F7F2E9] rounded-3xl border border-[#C49C56]/45 shadow-2xl grid md:grid-cols-2"
        >
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-white/90 hover:bg-white text-[#141B29] shadow-md cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left Photo Gallery */}
          <div className="p-4 sm:p-6 bg-white/70 flex flex-col gap-3 protected-surface">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#EFE8DC] border border-[#E2D9CB]">
              <img
                src={product.gallery[imgIdx] ?? product.coverImage}
                alt={product.title}
                draggable={false}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => onLookInside(product)}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#141B29]/90 hover:bg-[#141B29] text-[#E2C78E] text-xs font-bold px-3.5 py-2 rounded-full shadow-lg cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Open Protected Preview
              </button>
            </div>

            {/* Thumbnail Selector */}
            {product.gallery.length > 1 && (
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {product.gallery.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIdx(i)}
                    className={`w-16 h-16 shrink-0 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      i === imgIdx ? 'border-[#C49C56] scale-105' : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" draggable={false} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Info */}
          <div className="p-6 sm:p-8 flex flex-col">
            <div className="flex items-center gap-2 text-xs font-bold text-[#9B7738] uppercase tracking-wider mb-2">
              <FileText className="w-3.5 h-3.5" />
              {product.pagesLabel}
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#141B29] leading-tight mb-3">
              {product.title}
            </h2>

            <p className="text-sm text-[#454A54] leading-relaxed mb-5">{product.description}</p>

            {/* Highlights */}
            <ul className="space-y-2 mb-6">
              {product.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#1A202C]">
                  <CheckCircle2 className="w-4 h-4 text-[#C49C56] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="bg-white rounded-2xl p-3.5 border border-[#E5DDD0] text-xs text-[#454A54] mb-6 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#2E4A3E] shrink-0" />
              <span>
                <strong className="text-[#141B29]">{product.format}</strong> — Instant digital
                download. No physical book shipped.
              </span>
            </div>

            {/* Price & CTAs */}
            <div className="mt-auto space-y-3">
              <div className="flex items-baseline gap-2">
                <span className={`text-3xl font-extrabold ${isFree ? 'text-emerald-700' : 'text-[#141B29]'}`}>
                  {formatPrice(product.priceInr, product.priceUsd, currency)}
                </span>
                {product.compareInr && !isFree && (
                  <span className="text-sm text-[#9B9CA3] line-through">
                    {formatPrice(product.compareInr, product.compareUsd ?? 0, currency)}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => onLookInside(product)}
                  className="inline-flex items-center justify-center gap-2 bg-white border border-[#C49C56] text-[#141B29] hover:bg-[#EFE8DC] font-bold text-xs sm:text-sm py-3 rounded-full transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#9B7738]" />
                  Look Inside
                </button>
                <button
                  onClick={handleBuy}
                  disabled={isComingSoon}
                  className="inline-flex items-center justify-center gap-2 bg-[#141B29] hover:bg-[#1F2A3E] text-[#E2C78E] disabled:opacity-60 font-bold text-xs sm:text-sm py-3 rounded-full shadow-lg transition-all cursor-pointer"
                >
                  {isComingSoon ? (
                    'Launching Soon'
                  ) : isFree ? (
                    'Download Free'
                  ) : (
                    <>
                      Buy Now
                      <ExternalLink className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
