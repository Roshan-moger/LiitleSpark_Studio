import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  BookOpen,
  Download,
  Printer,
  ShieldCheck,
  ChevronDown,
  Gift,
  Check,
  Link2,
  X,
  Star,
} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import SecureBookPreviewModal from './components/SecureBookPreviewModal';
import Footer from './components/Footer';
import {
  PRODUCTS,
  CATEGORY_TABS,
  SIZE_FILTERS,
  TOPIC_FILTERS,
  type ProductCategory,
  type SizeFilter,
  type TopicFilter,
  type ProductItem,
} from './data/products';
import { formatPrice, type Currency } from './utils/format';

const FAQS = [
  {
    q: 'Are these physical books or digital downloads?',
    a: 'All LittleSpark Studio products are instant digital PDF downloads. Nothing is shipped physically — you can print pages immediately at home, at a local print shop, or use planners digitally on GoodNotes, Notability, or Samsung Notes.',
  },
  {
    q: 'Why can’t I download the preview pages in "Look Inside"?',
    a: 'To protect our original artwork from unauthorized copying, the Look Inside preview shows watermarked low-resolution sample pages inside a protected viewer. The moment you purchase, you receive the clean, full-resolution, watermark-free printable PDF!',
  },
  {
    q: 'Are the mandalas coloring pages or black-and-white pen drawings?',
    a: 'Most of our mandala packs (Classic, Animal Silhouettes, Cute Characters, 3D Optical, Origami Spirals, Floral Clusters, and Feather Fans) are crisp black-and-pen drawing & ink art templates — ideal for fineliner tracing, sketching, practicing patterns, or framing in pure black & white! Only our Dot & Ornate Jewel Mandalas pack (Style 08) is designed specifically as a jewel-tone & metallic-pen coloring edition.',
  },
  {
    q: 'Can I reprint the pages more than once?',
    a: 'Yes! Once you purchase a pack, keep the PDF saved forever and reprint your favorite mandala drawing templates or 2027 weekly/budget sheets as many times as you like for personal or classroom use.',
  },
  {
    q: 'What paper & pens work best?',
    a: 'For black-and-pen Mandala drawing & tracing, 100–160 GSM smooth white paper works beautifully with black fineliners, micron pens, or brush pens. For the Dot & Jewel Coloring edition (Style 08), metallic gold/silver gel pens and colored pencils really shine! For the 2027 Planner, standard 80–100 GSM A4 paper is perfect.',
  },
  {
    q: 'Which countries and payment methods are supported?',
    a: 'Switch currency anytime in the top bar between ₹ INR (UPI / GPay / PhonePe / Cards via SuperProfile or Razorpay) and $ USD (Cards / PayPal via Gumroad or Etsy).',
  },
];

export default function App() {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [activeSize, setActiveSize] = useState<SizeFilter>('all');
  const [activeTopic, setActiveTopic] = useState<TopicFilter>('all');
  const [previewProduct, setPreviewProduct] = useState<ProductItem | null>(null);
  const [detailProduct, setDetailProduct] = useState<ProductItem | null>(null);
  const [linkNoticeProduct, setLinkNoticeProduct] = useState<ProductItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const catOk = activeCategory === 'all' || p.category === activeCategory;
      const sizeOk = activeSize === 'all' || p.sizeBucket === activeSize;
      const topicOk = activeTopic === 'all' || p.topicTags.includes(activeTopic);
      return catOk && sizeOk && topicOk;
    });
  }, [activeCategory, activeSize, activeTopic]);

  const jumpToFilter = (cat: ProductCategory, size: SizeFilter = 'all', topic: TopicFilter = 'all') => {
    setActiveCategory(cat);
    setActiveSize(size);
    setActiveTopic(topic);
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setActiveSize('all');
    setActiveTopic('all');
  };

  const freebies = useMemo(() => PRODUCTS.filter((p) => p.category === 'freebies'), []);

  const openProductById = (id: string, openPreview = false) => {
    const found = PRODUCTS.find((p) => p.id === id);
    if (!found) return;
    if (openPreview) {
      setPreviewProduct(found);
    } else {
      setDetailProduct(found);
    }
  };

  const handleOpenPreview = (p: ProductItem) => {
    setDetailProduct(null);
    setPreviewProduct(p);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F2E9] text-[#141B29]">
      <Navbar
        currency={currency}
        onToggleCurrency={() => setCurrency((c) => (c === 'INR' ? 'USD' : 'INR'))}
      />

      <main className="flex-1 no-print">
        {/* Hero */}
        <Hero
          currency={currency}
          onOpenQuickPreview={() => setPreviewProduct(PRODUCTS[0])}
        />

        {/* Animated Marquee Strip */}
        <div className="bg-[#141B29] border-y border-[#C49C56]/30 py-3 overflow-hidden whitespace-nowrap">
          <motion.div
            className="inline-flex items-center gap-8 text-xs font-bold tracking-[0.22em] text-[#E2C78E] uppercase"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          >
            {Array.from({ length: 2 }).map((_, rep) => (
              <span key={rep} className="inline-flex items-center gap-8 pr-8">
                <span>200 Mandala Ink Drawings</span>
                <Sparkles className="w-3.5 h-3.5 text-[#C49C56]" />
                <span>Black &amp; Pen Art Templates</span>
                <Sparkles className="w-3.5 h-3.5 text-[#C49C56]" />
                <span>Dot &amp; Jewel Coloring Edition</span>
                <Sparkles className="w-3.5 h-3.5 text-[#C49C56]" />
                <span>2027 Aesthetic Planners</span>
                <Sparkles className="w-3.5 h-3.5 text-[#C49C56]" />
                <span>Protected Look Inside Previews</span>
                <Sparkles className="w-3.5 h-3.5 text-[#C49C56]" />
                <span>New Downloads Added Regularly</span>
                <Sparkles className="w-3.5 h-3.5 text-[#C49C56]" />
              </span>
            ))}
          </motion.div>
        </div>

        {/* Highlight 3-Tier Offer Spotlight */}
        <section id="bundles" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold tracking-[0.24em] text-[#9B7738] uppercase mb-2">
              Simple Honest Value
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#141B29]">
              Pick Your <span className="italic text-[#9B7738]">Perfect</span> Pack
            </h2>
            <p className="text-sm text-[#595F6A] mt-3">
              Start small with a single favorite pack, or grab the complete master collection for
              maximum savings.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {[
              {
                badge: 'START SMALL',
                title: 'Single-Style Packs',
                price: formatPrice(29, 1.99, currency),
                sub: 'or 2027 Mini Focus Packs from ' + formatPrice(49, 2.99, currency),
                highlight: false,
                points: [
                  'Pick 1 mandala style (25 unique designs)',
                  'Or 2027 Calendar, Budget, Habit or Study mini',
                  'Protected Look Inside before you buy',
                ],
                target: 'm-pack-as',
              },
              {
                badge: 'MOST POPULAR',
                title: '200 Unique Mandalas',
                price: formatPrice(199, 9.99, currency),
                sub: 'All 8 styles · Less than ₹1 per design!',
                highlight: true,
                points: [
                  'ALL 8 signature styles × 25 designs each',
                  '211 luxury A4 pages with TOC & dividers',
                  'Reprint favorites forever for home & gifts',
                ],
                target: 'mandala-200-master',
              },
              {
                badge: 'NEW YEAR 2027',
                title: 'All 4 Themes 2027',
                price: formatPrice(249, 11.99, currency),
                sub: '320 pure-vector pages (Print + GoodNotes)',
                highlight: false,
                points: [
                  'Beige, Sage, Soft Lavender & Midnight Gold',
                  'All 4 full 70-page planners + 4 mini packs',
                  'Tiny 2.63 MB instant download ZIP',
                ],
                target: 'planner-2027-mega',
              },
            ].map((tier, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className={`rounded-3xl p-7 flex flex-col border transition-shadow ${
                  tier.highlight
                    ? 'bg-[#141B29] text-white border-[#C49C56] shadow-[0_24px_60px_rgba(20,27,41,0.28)] ring-2 ring-[#C49C56]/40 md:-mt-3 md:mb-3'
                    : 'bg-white text-[#141B29] border-[#E5DDD0] shadow-md'
                }`}
              >
                <span
                  className={`self-start text-[10px] font-extrabold tracking-widest px-3 py-1 rounded-full mb-5 ${
                    tier.highlight ? 'bg-[#C49C56] text-[#141B29]' : 'bg-[#F7F2E9] text-[#9B7738]'
                  }`}
                >
                  {tier.badge}
                </span>
                <h3 className="font-serif text-3xl font-bold mb-1">{tier.title}</h3>
                <div
                  className={`font-sans text-4xl font-extrabold mt-2 ${
                    tier.highlight ? 'text-[#E2C78E]' : 'text-[#141B29]'
                  }`}
                >
                  {tier.price}
                </div>
                <p
                  className={`text-xs mt-1 mb-6 ${
                    tier.highlight ? 'text-white/75' : 'text-[#6B7078]'
                  }`}
                >
                  {tier.sub}
                </p>
                <ul className="space-y-3 text-sm mb-7 flex-1">
                  {tier.points.map((pt, k) => (
                    <li key={k} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.highlight ? 'text-[#E2C78E]' : 'text-[#2E4A3E]'
                        }`}
                      />
                      <span className={tier.highlight ? 'text-white/90' : 'text-[#3A3F48]'}>
                        {pt}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openProductById(tier.target, false)}
                  className={`w-full py-3 rounded-full text-sm font-bold transition-all cursor-pointer ${
                    tier.highlight
                      ? 'bg-[#C49C56] text-[#141B29] hover:bg-[#D7B26B]'
                      : 'bg-[#141B29] text-white hover:bg-[#2E3B6E]'
                  }`}
                >
                  View Gallery &amp; Look Inside
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Full Filterable Shop Grid — Pick Exactly What You Need */}
        <section id="shop" className="py-16 sm:py-22 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
            <div>
              <div className="text-xs font-bold tracking-[0.24em] text-[#9B7738] uppercase mb-2">
                Only Buy What You Need
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#141B29]">
                Pick Your <span className="italic text-[#9B7738]">Size &amp; Topic</span>
              </h2>
              <p className="text-sm text-[#595F6A] mt-2">
                Don&apos;t need all 200 pages? Click any size (<strong>25 / 50 / 100 / 150 / 200</strong>) or topic (<strong>Animals &amp; Birds, Floral, Cute, 3D, Budget…</strong>) below!
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORY_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`relative px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#141B29] text-[#E2C78E] shadow-md'
                        : 'bg-white text-[#454A54] border border-[#DED6CA] hover:border-[#C49C56]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 1-Click Size + Topic Filter Box */}
          <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#E5DDD0] shadow-xs mb-8 space-y-3.5">
            {/* Row 1: Pack Size */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold tracking-widest uppercase text-[#9B7738] w-20 shrink-0">
                By Size:
              </span>
              {SIZE_FILTERS.map((sf) => {
                const active = activeSize === sf.id;
                return (
                  <button
                    key={sf.id}
                    onClick={() => setActiveSize(sf.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#C49C56] text-[#141B29] shadow-xs'
                        : 'bg-[#F7F2E9] text-[#454A54] hover:bg-[#EAE1D2]'
                    }`}
                  >
                    {sf.label}
                  </button>
                );
              })}
            </div>

            {/* Row 2: Topic / Theme */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#F0EAE0]">
              <span className="text-[11px] font-extrabold tracking-widest uppercase text-[#9B7738] w-20 shrink-0">
                By Topic:
              </span>
              {TOPIC_FILTERS.map((tf) => {
                const active = activeTopic === tf.id;
                return (
                  <button
                    key={tf.id}
                    onClick={() => setActiveTopic(tf.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#141B29] text-[#E2C78E] shadow-xs'
                        : 'bg-[#F7F2E9] text-[#454A54] hover:bg-[#EAE1D2]'
                    }`}
                  >
                    {tf.label}
                  </button>
                );
              })}
            </div>

            {/* Live Count + Quick Jump + Reset */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F0EAE0] text-xs">
              <span className="text-[#595F6A]">
                Showing <strong className="text-[#141B29]">{filteredProducts.length}</strong> of{' '}
                <strong>{PRODUCTS.length}</strong> ready PDF packs
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => jumpToFilter('mandalas', '25', 'animals-birds')}
                  className="text-[11px] font-bold text-[#1F5E5B] hover:underline cursor-pointer"
                >
                  Only Birds &amp; Animals (25)
                </button>
                <span className="text-[#D4CCC0]">·</span>
                <button
                  onClick={() => jumpToFilter('mandalas', '50', 'all')}
                  className="text-[11px] font-bold text-[#2E3B6E] hover:underline cursor-pointer"
                >
                  All 50-Page Packs
                </button>
                <span className="text-[#D4CCC0]">·</span>
                <button
                  onClick={() => jumpToFilter('mandalas', '150', 'all')}
                  className="text-[11px] font-bold text-[#4B3B5C] hover:underline cursor-pointer"
                >
                  150-Page Pack
                </button>
                {(activeCategory !== 'all' || activeSize !== 'all' || activeTopic !== 'all') && (
                  <>
                    <span className="text-[#D4CCC0]">·</span>
                    <button
                      onClick={resetFilters}
                      className="text-[11px] font-extrabold text-[#9B7738] hover:underline cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Animated Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#E5DDD0] p-12 text-center">
              <p className="font-serif text-2xl font-bold text-[#141B29] mb-2">
                No packs match that exact combo yet
              </p>
              <p className="text-sm text-[#595F6A] mb-5">
                Try clearing one filter to see all available sizes &amp; topics.
              </p>
              <button
                onClick={resetFilters}
                className="bg-[#141B29] text-[#E2C78E] text-xs font-bold px-6 py-2.5 rounded-full cursor-pointer"
              >
                Show All {PRODUCTS.length} Packs
              </button>
            </div>
          ) : (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, i) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    currency={currency}
                    index={i}
                    onLookInside={handleOpenPreview}
                    onOpenDetails={(p) => setDetailProduct(p)}
                    onMissingLink={(p) => setLinkNoticeProduct(p)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </section>

        {/* Free Lead-Magnet Samplers Strip */}
        <section id="freebies" className="py-16 bg-[#EFE8DC] border-y border-[#DED6CA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-emerald-800 uppercase mb-2">
                  <Gift className="w-4 h-4" />
                  Try Before You Buy
                </div>
                <h2 className="font-serif text-4xl font-bold text-[#141B29]">
                  Free Printable <span className="italic text-[#2E4A3E]">Taste Samplers</span>
                </h2>
              </div>
              <p className="text-sm text-[#595F6A] max-w-md">
                Print these completely free sample packs on your own paper first to see how crisp
                and clean LittleSpark Studio files look!
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {freebies.map((f) => (
                <motion.div
                  key={f.id}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-3xl p-5 sm:p-6 border border-[#D4CCC0] shadow-sm flex flex-col sm:flex-row gap-5 items-center protected-surface"
                >
                  <img
                    src={f.coverImage}
                    alt={f.title}
                    draggable={false}
                    className="w-full sm:w-44 h-40 object-cover rounded-2xl shrink-0"
                  />
                  <div className="flex-1 text-center sm:text-left">
                    <span className="inline-block bg-emerald-700 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full mb-2">
                      100% FREE
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#141B29]">{f.title}</h3>
                    <p className="text-xs text-[#595F6A] mt-1.5 mb-4">{f.description}</p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                      <button
                        onClick={() => handleOpenPreview(f)}
                        className="inline-flex items-center gap-1.5 bg-[#F7F2E9] hover:bg-[#E7DEC9] border border-[#C49C56] text-[#141B29] text-xs font-bold px-4 py-2 rounded-full cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#9B7738]" />
                        Look Inside
                      </button>
                      <button
                        onClick={() =>
                          f.buyUrl ? window.open(f.buyUrl, '_blank', 'noopener,noreferrer') : setLinkNoticeProduct(f)
                        }
                        className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-4 py-2 rounded-full cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Get Free PDF
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why LittleSpark Studio */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Printer, title: 'Pure-White Print Ready', desc: 'Clean high-contrast pages save ink and print sharp on any home printer.' },
              { icon: ShieldCheck, title: 'Protected Look Inside', desc: 'Safely flip through real watermarked samples before spending a single rupee.' },
              { icon: Download, title: 'Lifetime Reprints', desc: 'Download once, save forever — reprint favorites anytime with new palettes.' },
              { icon: Star, title: 'Growing Store Library', desc: 'New art templates, planners, cozy coloring & kids bundles added regularly.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-white rounded-2xl p-6 border border-[#E5DDD0] shadow-xs"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#141B29] text-[#E2C78E] flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#141B29] mb-1.5">{item.title}</h3>
                <p className="text-xs text-[#595F6A] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="pb-20 max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="text-xs font-bold tracking-[0.24em] text-[#9B7738] uppercase mb-2">
              Questions?
            </div>
            <h2 className="font-serif text-4xl font-bold text-[#141B29]">
              Frequently Asked
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-[#E5DDD0] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-semibold text-sm sm:text-base text-[#141B29]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9B7738] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-sm text-[#595F6A] leading-relaxed border-t border-[#F4EFE6] pt-3">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={detailProduct}
        currency={currency}
        onClose={() => setDetailProduct(null)}
        onLookInside={handleOpenPreview}
        onMissingLink={(p) => setLinkNoticeProduct(p)}
      />

      {/* Protected Look-Inside Book Viewer Modal */}
      <SecureBookPreviewModal
        product={previewProduct}
        currency={currency}
        onClose={() => setPreviewProduct(null)}
        onMissingLink={(p) => setLinkNoticeProduct(p)}
      />

      {/* Friendly Checkout Link Setup Notice (shown until user pastes real buyUrl) */}
      <AnimatePresence>
        {linkNoticeProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 bg-[#0F1521]/75 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setLinkNoticeProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-md w-full rounded-3xl p-6 border border-[#C49C56] shadow-2xl relative"
            >
              <button
                onClick={() => setLinkNoticeProduct(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-[#F7F2E9] text-[#141B29] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="w-11 h-11 rounded-2xl bg-[#141B29] text-[#E2C78E] flex items-center justify-center mb-4">
                <Link2 className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#141B29] mb-2">
                Checkout Link Ready to Connect
              </h3>
              <p className="text-sm text-[#595F6A] leading-relaxed mb-4">
                Paste your live SuperProfile, Gumroad, Razorpay, or Etsy URL for{' '}
                <strong className="text-[#141B29]">{linkNoticeProduct.shortTitle}</strong> inside{' '}
                <code className="bg-[#F7F2E9] px-1.5 py-0.5 rounded text-xs font-mono text-[#9B7738]">
                  src/data/products.ts
                </code>{' '}
                (item id: <code className="font-mono text-xs">{linkNoticeProduct.id}</code>).
              </p>
              <button
                onClick={() => setLinkNoticeProduct(null)}
                className="w-full py-2.5 rounded-full bg-[#141B29] text-[#E2C78E] text-sm font-bold cursor-pointer"
              >
                Got It
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
