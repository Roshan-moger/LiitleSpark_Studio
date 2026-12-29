import { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Volume2,
  X,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  ExternalLink,
  Instagram,
  Film,
  Sparkles,
  ArrowRight,
  Share2,
} from 'lucide-react';
import { REELS, REEL_CATEGORIES, type ReelCategory, type ReelItem } from '../data/reels';
import { SITE_CONFIG } from '../data/siteConfig';

interface ReelsSectionProps {
  onOpenCollection: (key: 'mandalas' | 'kids' | 'planners' | 'cozy') => void;
}

export default function ReelsSection({ onOpenCollection }: ReelsSectionProps) {
  const [activeCat, setActiveCat] = useState<ReelCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const filtered = useMemo(
    () => (activeCat === 'all' ? REELS : REELS.filter((r) => r.category === activeCat)),
    [activeCat]
  );

  const currentReel: ReelItem | null =
    activeIndex !== null && filtered[activeIndex] ? filtered[activeIndex] : null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, filtered.length]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [currentReel?.id]);

  const copyCaption = async (reel: ReelItem) => {
    const text = `${reel.caption}\n\nShop: ${reel.buyUrl || SITE_CONFIG.storeUrl}\nWebsite: ${SITE_CONFIG.websiteUrl}\n\n${reel.hashtags}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(reel.id);
    setTimeout(() => setCopiedId((prev) => (prev === reel.id ? null : prev)), 2200);
  };

  const shareReel = async (reel: ReelItem) => {
    const shareUrl = reel.buyUrl || SITE_CONFIG.websiteUrl;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${reel.title} — LittleSpark Studio`, text: reel.caption, url: shareUrl });
        return;
      } catch {
        // Fallback to copy
      }
    }
    copyCaption(reel);
  };

  return (
    <section
      id="reels"
      className="py-16 sm:py-22 bg-[#141B29] text-white border-y border-[#C49C56]/30 relative overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -top-28 right-0 w-[440px] h-[440px] rounded-full bg-[#C49C56]/12 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 w-[380px] h-[380px] rounded-full bg-[#2E4A3E]/25 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] text-[#E2C78E] uppercase mb-2.5">
              <Film className="w-4 h-4" />
              Promotion &amp; Marketing Reels
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight">
              Watch Our <span className="italic text-[#E2C78E]">Product Reels</span>
            </h2>
            <p className="text-sm text-white/75 mt-2 leading-relaxed">
              15 voiced 9:16 promo reels showcasing real pages across Mandalas (Pen &amp; Pencil
              Filling), Kids Drawing Packs, 2027 Aesthetic Planners &amp; Cozy Bold &amp; Easy
              Coloring. Tap any reel to play with sound or copy the ready-made Instagram / Facebook
              caption!
            </p>
          </div>

          <a
            href={SITE_CONFIG.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start lg:self-auto inline-flex items-center gap-2 bg-[#C49C56] hover:bg-[#D7B26B] text-[#141B29] text-xs font-extrabold px-5 py-3 rounded-full shadow-lg transition-all cursor-pointer shrink-0"
          >
            <Instagram className="w-4 h-4" />
            Follow for More Reels &amp; Freebies
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {REEL_CATEGORIES.map((cat) => {
            const active = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCat(cat.id);
                  setActiveIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#C49C56] text-[#141B29] shadow-md'
                    : 'bg-white/10 text-white/80 hover:bg-white/18 border border-white/12'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 9:16 Vertical Reel Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((reel, idx) => (
              <motion.div
                key={reel.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.2) }}
                whileHover={{ y: -5 }}
                onClick={() => setActiveIndex(idx)}
                className="group relative aspect-[9/16] rounded-2xl overflow-hidden bg-[#0F1521] border border-white/15 hover:border-[#C49C56] shadow-[0_14px_34px_rgba(0,0,0,0.35)] cursor-pointer"
              >
                <img
                  src={reel.posterSrc}
                  alt={reel.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/88" />

                {/* Top Badge Row */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
                  <span
                    style={{ backgroundColor: reel.accent }}
                    className="text-[#E2C78E] text-[9px] font-extrabold tracking-wider px-2 py-0.5 rounded-full border border-[#E2C78E]/30 truncate"
                  >
                    {reel.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-black/65 backdrop-blur-xs text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                    <Volume2 className="w-2.5 h-2.5 text-[#E2C78E]" />
                    {reel.duration}
                  </span>
                </div>

                {/* Center Play Pulse */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#C49C56]/92 text-[#141B29] flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-112">
                    <Play className="w-5 h-5 fill-[#141B29] ml-0.5" />
                  </div>
                </div>

                {/* Bottom Title & Price */}
                <div className="absolute bottom-0 inset-x-0 p-3">
                  <div className="text-xs sm:text-[13px] font-bold text-white leading-snug line-clamp-2">
                    {reel.title}
                  </div>
                  <div className="flex items-center justify-between gap-1 mt-1.5">
                    <span className="text-[11px] font-extrabold text-[#E2C78E]">
                      {reel.priceLabel}
                    </span>
                    <span className="text-[9px] font-semibold text-white/75 inline-flex items-center gap-0.5">
                      <Sparkles className="w-2.5 h-2.5 text-[#E2C78E]" />
                      Watch
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Marketing CTA Strip */}
        <div className="mt-10 bg-white/6 border border-[#C49C56]/30 rounded-3xl px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <div className="text-xs font-extrabold tracking-widest uppercase text-[#E2C78E] mb-0.5">
              Promoting LittleSpark Studio?
            </div>
            <p className="text-xs sm:text-sm text-white/80">
              Click any reel above to watch with voiceover, music &amp; copy the ready-to-post
              Instagram / Facebook caption &amp; hashtags in one tap.
            </p>
          </div>
          <a
            href={SITE_CONFIG.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#141B29] hover:bg-[#FAF6EE] text-xs font-extrabold px-5 py-2.5 rounded-full transition-colors shrink-0"
          >
            Visit PDFCart Store
            <ExternalLink className="w-3.5 h-3.5 text-[#9B7738]" />
          </a>
        </div>
      </div>

      {/* Full-Screen Vertical Reel Player Modal */}
      <AnimatePresence>
        {currentReel && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-[#070B12]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.93, opacity: 0, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-[#141B29] border border-[#C49C56]/55 rounded-3xl overflow-hidden shadow-2xl max-w-4xl w-full grid md:grid-cols-12 max-h-[92vh]"
            >
              {/* Close button */}
              <button
                onClick={() => setActiveIndex(null)}
                aria-label="Close Reel"
                className="absolute top-3.5 right-3.5 z-20 p-2 rounded-full bg-black/60 hover:bg-[#C49C56] text-white hover:text-[#141B29] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left: 9:16 Video Player */}
              <div className="md:col-span-6 relative bg-black flex items-center justify-center max-h-[56vh] md:max-h-[86vh]">
                <video
                  ref={videoRef}
                  key={currentReel.id}
                  src={currentReel.videoSrc}
                  poster={currentReel.posterSrc}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain max-h-[56vh] md:max-h-[86vh]"
                />

                {/* Prev / Next Reel buttons */}
                {filtered.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)
                      }
                      aria-label="Previous Reel"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-[#C49C56] text-white hover:text-[#141B29] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                      aria-label="Next Reel"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-[#C49C56] text-white hover:text-[#141B29] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Right: Promo Details, Caption Copy & Buy CTA */}
              <div className="md:col-span-6 p-5 sm:p-7 flex flex-col overflow-y-auto">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    style={{ backgroundColor: currentReel.accent }}
                    className="text-[#E2C78E] text-[10px] font-extrabold tracking-widest px-3 py-1 rounded-full border border-[#E2C78E]/30"
                  >
                    {currentReel.badge}
                  </span>
                  <span className="text-xs text-white/60 font-semibold">
                    Reel {activeIndex + 1} of {filtered.length} · {currentReel.duration}
                  </span>
                </div>

                <h3 className="font-serif text-3xl font-bold text-white leading-tight">
                  {currentReel.title}
                </h3>
                <p className="text-xs text-[#E2C78E] font-semibold mt-1 mb-4">
                  {currentReel.subtitle}
                </p>

                {/* Ready-to-Post Promo Caption Box */}
                <div className="bg-white/6 border border-white/12 rounded-2xl p-4 mb-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-extrabold tracking-widest uppercase text-[#E2C78E]">
                      Ready-to-Post Reel Caption
                    </span>
                    <button
                      onClick={() => copyCaption(currentReel)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#141B29] bg-[#E2C78E] hover:bg-[#C49C56] px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                    >
                      {copiedId === currentReel.id ? (
                        <>
                          <Check className="w-3 h-3" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-white/85 leading-relaxed whitespace-pre-line">
                    {currentReel.caption}
                  </p>
                  <p className="text-[11px] text-[#E2C78E]/80 mt-2.5 leading-relaxed">
                    {currentReel.hashtags}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="mt-auto space-y-2.5">
                  {currentReel.buyUrl ? (
                    <a
                      href={currentReel.buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#C49C56] hover:bg-[#D7B26B] text-[#141B29] text-sm font-extrabold py-3 rounded-full transition-colors shadow-lg"
                    >
                      Buy Now · {currentReel.priceLabel}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      onClick={() => {
                        setActiveIndex(null);
                        onOpenCollection(currentReel.targetCollection);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#C49C56] hover:bg-[#D7B26B] text-[#141B29] text-sm font-extrabold py-3 rounded-full transition-colors shadow-lg cursor-pointer"
                    >
                      Explore Packs · {currentReel.priceLabel}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => shareReel(currentReel)}
                      className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/18 text-white text-xs font-bold py-2.5 rounded-full border border-white/15 transition-colors cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5 text-[#E2C78E]" />
                      Share Reel
                    </button>
                    <a
                      href={SITE_CONFIG.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/18 text-white text-xs font-bold py-2.5 rounded-full border border-white/15 transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5 text-[#E2C78E]" />
                      Follow Us
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
