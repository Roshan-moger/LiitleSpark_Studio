import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, BookOpen, Download, ShieldCheck, Printer, Play } from 'lucide-react';
import { formatPrice, type Currency } from '../utils/format';

interface HeroProps {
  currency: Currency;
  onOpenQuickPreview: () => void;
}

const SPARKS = [
  { top: '12%', left: '8%', size: 16, delay: 0 },
  { top: '26%', left: '44%', size: 12, delay: 0.7 },
  { top: '76%', left: '16%', size: 14, delay: 1.2 },
  { top: '18%', right: '10%', size: 18, delay: 0.4 },
  { top: '68%', right: '6%', size: 13, delay: 1.6 },
];

export default function Hero({ currency, onOpenQuickPreview }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
      {/* Soft warm radial aura */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#C49C56]/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-[#2E4A3E]/10 blur-3xl" />

      {/* Floating ambient sparks */}
      {SPARKS.map((s, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute text-[#C49C56]/55 hidden sm:block"
          style={{ top: s.top, left: s.left, right: s.right }}
          animate={{ y: [0, -10, 0], opacity: [0.35, 0.9, 0.35], rotate: [0, 20, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
        >
          <Sparkles style={{ width: s.size, height: s.size }} />
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center relative">
        {/* Left Copy */}
        <motion.div
          className="lg:col-span-6 space-y-6 text-center lg:text-left"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 bg-white border border-[#C49C56]/45 text-[#141B29] text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C49C56]" />
            Official Digital Printables Store
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl xl:text-[68px] font-bold text-[#141B29] leading-[1.03] tracking-tight">
            Art, Calm &amp;{' '}
            <span className="italic text-[#9B7738] font-semibold">Planning</span>
            <br />
            Made Printable.
          </h1>

          <p className="text-base sm:text-lg text-[#454A54] max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Discover <strong className="text-[#141B29]">200 Unique Mandala Templates</strong> for
            crisp black-pen, <strong className="text-[#141B29]">pencil drawing &amp; pencil filling</strong>{' '}
            (plus Dot &amp; Jewel coloring),{' '}
            <strong className="text-[#141B29]">200 Cozy Bold &amp; Easy Coloring</strong> pages,{' '}
            <strong className="text-[#141B29]">Kids Drawing Packs</strong>, and pure-vector{' '}
            <strong className="text-[#141B29]">2027 Aesthetic Planners</strong> — preview every book
            safely inside before you buy.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
            <motion.a
              href="#shop"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-[#141B29] text-[#F7F2E9] hover:bg-[#1F2A3E] font-semibold px-7 py-3.5 rounded-full shadow-[0_12px_28px_rgba(20,27,41,0.22)] transition-colors text-sm cursor-pointer"
            >
              Explore All Packs
              <ArrowRight className="w-4 h-4 text-[#E2C78E]" />
            </motion.a>

            <motion.button
              onClick={onOpenQuickPreview}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-white border border-[#C49C56] text-[#141B29] hover:bg-[#FAF6EE] font-semibold px-6 py-3.5 rounded-full shadow-xs transition-colors text-sm cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#9B7738]" />
              Look Inside Preview
            </motion.button>

            <motion.a
              href="#reels"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-[#FAF6EE] border border-[#DED6CA] hover:border-[#C49C56] text-[#141B29] font-semibold px-5 py-3.5 rounded-full shadow-xs transition-colors text-sm cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-[#9B7738] fill-[#9B7738]" />
              Watch Promo Reels
            </motion.a>
          </div>

          {/* Trust Micro-Row */}
          <div className="grid grid-cols-3 gap-3 pt-4 max-w-lg mx-auto lg:mx-0 border-t border-[#DED6CA]">
            {[
              { icon: Download, title: 'Instant PDF', sub: 'Download anytime' },
              { icon: Printer, title: 'Reprint Forever', sub: 'A4 & Tablet ready' },
              { icon: ShieldCheck, title: 'Protected Preview', sub: 'Inspect before buying' },
            ].map((it, idx) => (
              <div key={idx} className="flex flex-col items-center lg:items-start gap-0.5 text-center lg:text-left">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141B29]">
                  <it.icon className="w-3.5 h-3.5 text-[#C49C56]" />
                  {it.title}
                </div>
                <div className="text-[11px] text-[#6B7078]">{it.sub}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Animated Fanned Showcase */}
        <div className="lg:col-span-6 relative h-[380px] sm:h-[470px] flex items-center justify-center protected-surface">
          {/* Left tilted card — 2027 Planner */}
          <motion.div
            initial={{ opacity: 0, x: -40, rotate: -14 }}
            animate={{ opacity: 1, x: 0, rotate: -9, y: [0, -8, 0] }}
            transition={{
              opacity: { duration: 0.7, delay: 0.15 },
              x: { duration: 0.7, delay: 0.15 },
              y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileHover={{ rotate: -2, scale: 1.05, zIndex: 30 }}
            className="absolute left-1 sm:left-4 top-8 sm:top-10 w-[56%] sm:w-[54%] bg-white rounded-2xl p-2 shadow-[0_24px_60px_rgba(20,27,41,0.18)] border border-[#E2C78E]/50 cursor-pointer"
          >
            <img
              src="/images/planner-hero.jpg"
              alt="2027 Aesthetic Life Planner"
              className="w-full aspect-16/10 object-cover rounded-xl"
              draggable={false}
            />
            <div className="pt-2.5 pb-1 px-2 flex items-center justify-between text-xs">
              <span className="font-bold text-[#141B29]">2027 Planners</span>
              <span className="font-bold text-[#9B7738]">From {formatPrice(49, 2.99, currency)}</span>
            </div>
          </motion.div>

          {/* Right front hero card — Before & After Mandala */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 6 }}
            animate={{ opacity: 1, y: [0, 8, 0], rotate: 4 }}
            transition={{
              opacity: { duration: 0.8, delay: 0.25 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
            }}
            whileHover={{ rotate: 0, scale: 1.04, zIndex: 30 }}
            className="absolute right-1 sm:right-4 bottom-2 sm:bottom-4 w-[62%] sm:w-[58%] bg-white rounded-2xl p-2.5 shadow-[0_28px_70px_rgba(20,27,41,0.24)] border border-[#C49C56]/60 cursor-pointer"
          >
            <img
              src="/images/mandala-before-after.jpg"
              alt="200 Unique Mandalas Preview"
              className="w-full aspect-square object-cover rounded-xl"
              draggable={false}
            />
            <div className="pt-2.5 pb-1 px-2 flex items-center justify-between">
              <div>
                <div className="font-bold text-sm text-[#141B29]">200 Mandala Drawings</div>
                <div className="text-[11px] text-[#6B7078]">Pen, Pencil Filling &amp; Jewel Art</div>
              </div>
              <span className="bg-[#141B29] text-[#E2C78E] text-xs font-bold px-2.5 py-1 rounded-full">
                From {formatPrice(29, 1.99, currency)}
              </span>
            </div>
          </motion.div>

          {/* Floating Gold Pill Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
            transition={{ opacity: { delay: 0.5 }, y: { duration: 3.8, repeat: Infinity } }}
            className="absolute left-3 sm:left-8 bottom-8 bg-[#141B29] text-[#E2C78E] rounded-2xl px-4 py-2.5 shadow-xl border border-[#C49C56]/60 hidden sm:flex items-center gap-2.5 z-20"
          >
            <div className="w-8 h-8 rounded-full bg-[#C49C56]/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#E2C78E]" />
            </div>
            <div className="leading-tight">
              <div className="text-xs font-bold text-white">920+ Ready Pages</div>
              <div className="text-[10px] text-[#E2C78E]">4 Complete Collections</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
