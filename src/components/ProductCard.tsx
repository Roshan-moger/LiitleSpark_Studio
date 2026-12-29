import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Clock, Sparkles } from 'lucide-react';
import type { ProductItem } from '../data/products';
import { formatPrice, type Currency } from '../utils/format';

interface ProductCardProps {
  product: ProductItem;
  currency: Currency;
  index: number;
  onLookInside: (product: ProductItem) => void;
  onOpenDetails: (product: ProductItem) => void;
  onMissingLink: (product: ProductItem) => void;
}

const BADGE_STYLES: Record<NonNullable<ProductItem['badgeTone']>, string> = {
  gold: 'bg-[#C49C56] text-[#141B29]',
  navy: 'bg-[#141B29] text-[#E2C78E]',
  sage: 'bg-[#2E4A3E] text-[#F2F6F3]',
  plum: 'bg-[#4B3B5C] text-[#FAF8FC]',
  free: 'bg-emerald-700 text-white',
  soon: 'bg-[#6E4B2F] text-[#FBEFD8]',
};

export default function ProductCard({
  product,
  currency,
  index,
  onLookInside,
  onOpenDetails,
  onMissingLink,
}: ProductCardProps) {
  const isComingSoon = product.status === 'coming-soon';
  const isFree = product.priceInr === 0;

  const handleBuyClick = () => {
    if (isComingSoon) {
      onOpenDetails(product);
      return;
    }
    if (product.buyUrl && product.buyUrl.trim().length > 4) {
      window.open(product.buyUrl, '_blank', 'noopener,noreferrer');
    } else {
      onMissingLink(product);
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.25) }}
      whileHover={{ y: -6 }}
      className={`group bg-white rounded-3xl overflow-hidden border flex flex-col transition-shadow duration-300 ${
        product.badgeTone === 'gold'
          ? 'border-[#C49C56]/70 shadow-[0_14px_40px_rgba(196,156,86,0.16)] hover:shadow-[0_24px_56px_rgba(196,156,86,0.28)]'
          : 'border-[#E5DDD0] shadow-[0_8px_24px_rgba(20,27,41,0.06)] hover:shadow-[0_22px_50px_rgba(20,27,41,0.14)]'
      }`}
    >
      {/* Image Cover */}
      <div
        onClick={() => onOpenDetails(product)}
        className="relative aspect-4/3 overflow-hidden bg-[#F3EDE3] cursor-pointer protected-surface"
      >
        <img
          src={product.coverImage}
          alt={product.title}
          loading="lazy"
          draggable={false}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Subtle gradient bottom for button legibility */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141B29]/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-[10px] font-extrabold tracking-wider px-2.5 py-1 rounded-full shadow-md ${
              BADGE_STYLES[product.badgeTone || 'navy']
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Quick Look Inside Overlay Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onLookInside(product);
          }}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#141B29]/90 hover:bg-[#141B29] text-[#E2C78E] text-[11px] font-bold px-3 py-1.5 rounded-full backdrop-blur-sm shadow-lg transition-all cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5" />
          Look Inside
        </button>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#9B7738] mb-1.5">
          <span>{product.pagesLabel}</span>
          <span className="inline-flex items-center gap-1 text-[#6B7078]">
            <Sparkles className="w-3 h-3 text-[#C49C56]" />
            {product.previewPages.length} preview pgs
          </span>
        </div>

        <h3
          onClick={() => onOpenDetails(product)}
          className="font-serif text-[21px] font-bold text-[#141B29] leading-snug mb-2 cursor-pointer group-hover:text-[#9B7738] transition-colors line-clamp-2"
        >
          {product.title}
        </h3>

        <p className="text-xs text-[#595F6A] leading-relaxed line-clamp-2 mb-4">
          {product.description}
        </p>

        {/* Bottom Price + Actions */}
        <div className="mt-auto pt-3 border-t border-[#F0EAE0] flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span
                className={`font-sans text-2xl font-extrabold tracking-tight ${
                  isFree ? 'text-emerald-700' : 'text-[#141B29]'
                }`}
              >
                {formatPrice(product.priceInr, product.priceUsd, currency)}
              </span>
              {product.compareInr && !isFree && (
                <span className="text-xs text-[#9B9CA3] line-through">
                  {formatPrice(product.compareInr, product.compareUsd ?? 0, currency)}
                </span>
              )}
            </div>
            <div className="text-[10px] text-[#7A7D84]">
              {isComingSoon ? 'Launching soon' : isFree ? 'Instant freebie' : 'Instant PDF download'}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleBuyClick}
              className={`inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-full transition-all cursor-pointer ${
                isComingSoon
                  ? 'bg-[#EDE5D8] text-[#6E4B2F] hover:bg-[#E2D6C3]'
                  : product.badgeTone === 'gold'
                  ? 'bg-[#141B29] text-[#E2C78E] hover:bg-[#1F2A3E] ring-2 ring-[#C49C56]/50'
                  : isFree
                  ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-[#141B29] text-white hover:bg-[#2E3B6E]'
              }`}
            >
              {isComingSoon ? (
                <>
                  <Clock className="w-3.5 h-3.5" />
                  Details
                </>
              ) : isFree ? (
                'Get Free'
              ) : (
                <>
                  Buy Now
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
