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
  ArrowLeft,
  ArrowRight,
  Layers,
} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import SecureBookPreviewModal from './components/SecureBookPreviewModal';
import ReelsSection from './components/ReelsSection';
import Footer from './components/Footer';
import {
  PRODUCTS,
  TOPIC_FILTERS,
  type SizeFilter,
  type TopicFilter,
  type ProductItem,
} from './data/products';
import { formatPrice, type Currency } from './utils/format';

type CollectionKey = 'mandalas' | 'kids' | 'planners' | 'cozy' | 'freebies';

interface CollectionDef {
  id: CollectionKey;
  title: string;
  subtitle: string;
  badge: string;
  cover: string;
  accent: string;
  priceSummaryInr: string;
  priceSummaryUsd: string;
  priceChips: { labelInr: string; labelUsd: string; size: SizeFilter; topic?: TopicFilter }[];
  countLabel: string;
  topics: TopicFilter[];
}

const COLLECTIONS: CollectionDef[] = [
  {
    id: 'mandalas',
    title: 'Unique Mandala Drawings',
    subtitle:
      '8 signature styles — 7 crisp Black-Pen, Pencil Drawing & Pencil-Filling packs plus the Dot & Jewel Coloring edition. Pick 25, 50, 100, 150, or all 200!',
    badge: '18 PACKS · FREE TO ₹199',
    cover: '/images/covers/m-mix-200.jpg',
    accent: '#141B29',
    priceSummaryInr: 'Free · ₹29 · ₹49 · ₹99 · ₹149 · ₹199',
    priceSummaryUsd: 'Free · $1.99 · $3.49 · $5.99 · $7.99 · $9.99',
    countLabel: '17 Paid + 1 Free Sampler',
    priceChips: [
      { labelInr: 'All Mandalas', labelUsd: 'All Mandalas', size: 'all' },
      { labelInr: 'Free Sampler', labelUsd: 'Free Sampler', size: 'free' },
      { labelInr: '₹29 (25 Pg)', labelUsd: '$1.99 (25 Pg)', size: '25' },
      { labelInr: '₹49 (50 Pg)', labelUsd: '$3.49 (50 Pg)', size: '50' },
      { labelInr: '₹99 (100 Pg)', labelUsd: '$5.99 (100 Pg)', size: '100' },
      { labelInr: '₹149 (150 Pg)', labelUsd: '$7.99 (150 Pg)', size: '150' },
      { labelInr: '₹199 (All 200)', labelUsd: '$9.99 (All 200)', size: '200+' },
    ],
    topics: ['all', 'animals-birds', 'cute', 'floral', '3d-origami', 'classic-jewel', 'wall-art', 'all-styles'],
  },
  {
    id: 'kids',
    title: 'Kids Drawing Templates',
    subtitle:
      'Screen-free printable fun across Animals, Birds, Vehicles, Flowers, Fruits, Fantasy, Objects & Guided Activities — ALL LIVE on PDFCart!',
    badge: '13 LIVE PACKS · ₹20 TO ₹199',
    cover: '/images/covers/k-bundle-207.jpg',
    accent: '#1F5E5B',
    priceSummaryInr: '₹20 · ₹49 · ₹75 · ₹99 · ₹149 · ₹199',
    priceSummaryUsd: '$1.49 · $2.99 · $3.99 · $4.99 · $6.99 · $9.99',
    countLabel: '8 Single ₹20 Packs + 5 Bundles',
    priceChips: [
      { labelInr: 'All Kids Packs', labelUsd: 'All Kids Packs', size: 'all' },
      { labelInr: '₹20 Activities (20 Pg)', labelUsd: '$1.49 (20 Pg)', size: 'mini' },
      { labelInr: '₹20 Single (24–38 Pg)', labelUsd: '$1.49 Single', size: '25' },
      { labelInr: '₹49 (50 Pg)', labelUsd: '$2.99 (50 Pg)', size: '50' },
      { labelInr: '₹75 (75 Pg)', labelUsd: '$3.99 (75 Pg)', size: '75' },
      { labelInr: '₹99 (100 Pg)', labelUsd: '$4.99 (100 Pg)', size: '100' },
      { labelInr: '₹149 (150 Pg)', labelUsd: '$6.99 (150 Pg)', size: '150' },
      { labelInr: '₹199 (All 207)', labelUsd: '$9.99 (All 207)', size: '200+' },
    ],
    topics: ['all', 'animals-birds', 'cute', 'floral', 'all-styles'],
  },
  {
    id: 'planners',
    title: '2027 Aesthetic Planners',
    subtitle:
      'Pure infinite-DPI vector PDFs with exact 2027 dates. 4 luxury themes (70 pages each) plus 4 focused mini packs — print or GoodNotes ready!',
    badge: '10 PACKS · FREE TO ₹249',
    cover: '/images/planner-hero.jpg',
    accent: '#3D352E',
    priceSummaryInr: 'Free · ₹49 · ₹149 · ₹249',
    priceSummaryUsd: 'Free · $2.99 · $6.99 · $11.99',
    countLabel: '4 Minis + 4 Themes + Mega + Free',
    priceChips: [
      { labelInr: 'All Planners', labelUsd: 'All Planners', size: 'all' },
      { labelInr: 'Free Sampler', labelUsd: 'Free Sampler', size: 'free' },
      { labelInr: '₹49 Mini (8–16 Pg)', labelUsd: '$2.99 Mini', size: 'mini' },
      { labelInr: '₹149 Full (70 Pg)', labelUsd: '$6.99 Full', size: '70' },
      { labelInr: '₹249 All 4 Themes', labelUsd: '$11.99 All 4', size: '200+' },
    ],
    topics: ['all', 'calendar-study', 'budget-habits', 'all-styles'],
  },
  {
    id: 'cozy',
    title: 'Cozy Bold & Easy Coloring',
    subtitle:
      '200 chunky-line relaxing everyday scenes — bedrooms, cute cafés, kawaii kitchens, cozy animals, plants & rainy campfires. Big open marker-friendly spaces!',
    badge: '18 PACKS · FREE TO ₹199',
    cover: '/images/covers/c-mix-200.jpg',
    accent: '#6B4E42',
    priceSummaryInr: 'Free · ₹29 · ₹49 · ₹99 · ₹149 · ₹199',
    priceSummaryUsd: 'Free · $1.99 · $3.49 · $5.99 · $7.99 · $9.99',
    countLabel: '17 Paid + 1 Free Sampler',
    priceChips: [
      { labelInr: 'All Cozy Packs', labelUsd: 'All Cozy Packs', size: 'all' },
      { labelInr: 'Free Sampler', labelUsd: 'Free Sampler', size: 'free' },
      { labelInr: '₹29 (25 Pg)', labelUsd: '$1.99 (25 Pg)', size: '25' },
      { labelInr: '₹49 (50 Pg)', labelUsd: '$3.49 (50 Pg)', size: '50' },
      { labelInr: '₹99 (100 Pg)', labelUsd: '$5.99 (100 Pg)', size: '100' },
      { labelInr: '₹149 (150 Pg)', labelUsd: '$7.99 (150 Pg)', size: '150' },
      { labelInr: '₹199 (All 200)', labelUsd: '$9.99 (All 200)', size: '200+' },
    ],
    topics: ['all', 'cute', 'animals-birds', 'floral', 'all-styles'],
  },
];

const FAQS = [
  {
    q: 'Are these physical books or digital downloads?',
    a: 'All LittleSpark Studio products are instant digital PDF downloads. Nothing is shipped physically — you can print pages immediately at home, at a local print shop, or use planners digitally on GoodNotes, Notability, or Samsung Notes.',
  },
  {
    q: 'Are the mandalas coloring pages or black-and-white pen drawings?',
    a: 'Most of our mandala packs (Classic, Animal Silhouettes, Cute Characters, 3D Optical, Origami Spirals, Floral Clusters, and Feather Fans) are crisp black-pen, pencil drawing & pencil-filling templates — ideal for fineliner tracing, graphite shading, colored-pencil filling, practicing patterns, or framing in pure black & white! Our Dot & Ornate Jewel Mandalas pack (Style 08) is designed specifically as a jewel-tone & metallic-pen coloring edition.',
  },
  {
    q: 'Why can’t I download the preview pages in "Look Inside"?',
    a: 'To protect our original artwork from unauthorized copying, the Look Inside preview shows watermarked low-resolution sample pages inside a protected viewer. The moment you purchase, you receive the clean, full-resolution, watermark-free printable PDF!',
  },
  {
    q: 'Can I reprint the pages more than once?',
    a: 'Yes! Once you purchase a pack, keep the PDF saved forever and reprint your favorite templates or 2027 sheets as many times as you like for personal or classroom use.',
  },
  {
    q: 'Which countries and payment methods are supported?',
    a: 'Switch currency anytime in the top bar between ₹ INR (UPI / GPay / PhonePe / Cards via PDFCart / SuperProfile) and $ USD (Cards / PayPal via Gumroad or Etsy).',
  },
];

export default function App() {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [openCollection, setOpenCollection] = useState<CollectionKey | null>(null);
  const [activeSize, setActiveSize] = useState<SizeFilter>('all');
  const [activeTopic, setActiveTopic] = useState<TopicFilter>('all');
  const [previewProduct, setPreviewProduct] = useState<ProductItem | null>(null);
  const [detailProduct, setDetailProduct] = useState<ProductItem | null>(null);
  const [linkNoticeProduct, setLinkNoticeProduct] = useState<ProductItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const openCollectionView = (key: CollectionKey, size: SizeFilter = 'all', topic: TopicFilter = 'all') => {
    setOpenCollection(key);
    setActiveSize(size);
    setActiveTopic(topic);
    setTimeout(() => {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const backToCollections = () => {
    setOpenCollection(null);
    setActiveSize('all');
    setActiveTopic('all');
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Match products inside the currently open collection (include that collection's free sampler too!)
  const collectionProducts = useMemo(() => {
    if (!openCollection) return [];
    const base = PRODUCTS.filter((p) => {
      if (openCollection === 'mandalas') {
        return p.category === 'mandalas' || p.id === 'free-mandala-sampler';
      }
      if (openCollection === 'planners') {
        return p.category === 'planners' || p.id === 'free-2027-sampler';
      }
      if (openCollection === 'cozy') {
        return p.category === 'cozy' || p.id === 'free-cozy-sampler';
      }
      return p.category === openCollection;
    });
    return base.filter((p) => {
      const sizeOk = activeSize === 'all' || p.sizeBucket === activeSize;
      const topicOk = activeTopic === 'all' || p.topicTags.includes(activeTopic);
      return sizeOk && topicOk;
    });
  }, [openCollection, activeSize, activeTopic]);

  const currentColDef = COLLECTIONS.find((c) => c.id === openCollection) || null;
  const freebies = useMemo(() => PRODUCTS.filter((p) => p.category === 'freebies'), []);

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
                <span>200 Mandalas · Pen &amp; Pencil Filling</span>
                <Sparkles className="w-3.5 h-3.5 text-[#C49C56]" />
                <span>Kids Drawing Packs (₹20 – ₹199)</span>
                <Sparkles className="w-3.5 h-3.5 text-[#C49C56]" />
                <span>2027 Aesthetic Planners</span>
                <Sparkles className="w-3.5 h-3.5 text-[#C49C56]" />
                <span>Dot &amp; Jewel Coloring Edition</span>
                <Sparkles className="w-3.5 h-3.5 text-[#C49C56]" />
                <span>200 Cozy Bold &amp; Easy Pages</span>
                <Sparkles className="w-3.5 h-3.5 text-[#C49C56]" />
                <span>4 Live Digital Collections</span>
                <Sparkles className="w-3.5 h-3.5 text-[#C49C56]" />
              </span>
            ))}
          </motion.div>
        </div>

        {/* Highlight 3-Tier Offer Spotlight */}
        <section id="bundles" className="py-14 sm:py-18 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-xs font-bold tracking-[0.24em] text-[#9B7738] uppercase mb-2">
              Simple Honest Value
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#141B29]">
              Top <span className="italic text-[#9B7738]">Collections</span> at a Glance
            </h2>
            <p className="text-sm text-[#595F6A] mt-2">
              Click any collection below to see <strong>every single price, size &amp; pack</strong> neatly inside.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {[
              {
                badge: 'LIVE ON PDFCART',
                title: 'Kids Drawing Packs',
                price: formatPrice(20, 1.49, currency),
                sub: 'to ' + formatPrice(199, 9.99, currency) + ' · 13 live packs & bundles',
                highlight: false,
                points: [
                  '8 separate ₹20 packs (20–38 pg)',
                  '5 bundles: 50, 75, 100, 150 & All 207',
                  'Instant UPI checkout on pdfcart.in',
                ],
                col: 'kids' as CollectionKey,
              },
              {
                badge: 'MOST POPULAR',
                title: 'Unique Mandalas',
                price: formatPrice(29, 1.99, currency),
                sub: 'to ' + formatPrice(199, 9.99, currency) + ' · 17 packs + Free Sampler',
                highlight: true,
                points: [
                  'Blank pen, pencil shading & Jewel art',
                  'Pick 25, 50, 100, 150, or All 200',
                  'Protected Look Inside every pack',
                ],
                col: 'mandalas' as CollectionKey,
              },
              {
                badge: 'NEW YEAR 2027',
                title: '2027 Life Planners',
                price: formatPrice(49, 2.99, currency),
                sub: 'to ' + formatPrice(249, 11.99, currency) + ' · 4 luxury themes',
                highlight: false,
                points: [
                  'Exact 2027 dated pure-vector PDFs',
                  '₹49 minis · ₹149 full · ₹249 all 4',
                  'Print on A4 or use on GoodNotes',
                ],
                col: 'planners' as CollectionKey,
              },
              {
                badge: '200 COZY SCENES',
                title: 'Cozy Bold & Easy',
                price: formatPrice(29, 1.99, currency),
                sub: 'to ' + formatPrice(199, 9.99, currency) + ' · 17 packs + Free Sampler',
                highlight: false,
                points: [
                  '8 chunky-line themes × 25 scenes',
                  'Marker, crayon & pencil friendly',
                  'Pick 25, 50, 100, 150, or All 200',
                ],
                col: 'cozy' as CollectionKey,
              },
            ].map((tier, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className={`rounded-3xl p-6 flex flex-col border transition-shadow ${
                  tier.highlight
                    ? 'bg-[#141B29] text-white border-[#C49C56] shadow-[0_24px_60px_rgba(20,27,41,0.28)] ring-2 ring-[#C49C56]/40 lg:-mt-2 lg:mb-2'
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
                  className={`font-sans text-3xl sm:text-4xl font-extrabold mt-2 ${
                    tier.highlight ? 'text-[#E2C78E]' : 'text-[#141B29]'
                  }`}
                >
                  From {tier.price}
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
                  onClick={() => openCollectionView(tier.col)}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-full text-sm font-bold transition-all cursor-pointer ${
                    tier.highlight
                      ? 'bg-[#C49C56] text-[#141B29] hover:bg-[#D7B26B]'
                      : 'bg-[#141B29] text-white hover:bg-[#2E3B6E]'
                  }`}
                >
                  Open &amp; See All Prices
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ORGANIZED COLLECTIONS HUB (Click inside any category to see ALL prices & packs!) */}
        <section id="shop" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#E5DDD0]">
          <AnimatePresence mode="wait">
            {!openCollection ? (
              /* ---------- VIEW A: CLEAN 4-COLLECTION HUB ---------- */
              <motion.div
                key="hub"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] text-[#9B7738] uppercase mb-2">
                    <Layers className="w-4 h-4" />
                    Browse By Collection
                  </div>
                  <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#141B29]">
                    Choose a <span className="italic text-[#9B7738]">Category</span>
                  </h2>
                  <p className="text-sm text-[#595F6A] mt-2">
                    Instead of scrolling through 59 files at once, click any of our <strong>4 digital product collections</strong> below to view <strong>all packs &amp; all prices cleanly inside!</strong>
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-7">
                  {COLLECTIONS.map((col, i) => (
                    <motion.div
                      key={col.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.06 }}
                      whileHover={{ y: -6 }}
                      onClick={() => openCollectionView(col.id)}
                      className="group bg-white rounded-3xl overflow-hidden border border-[#E5DDD0] hover:border-[#C49C56] shadow-[0_10px_30px_rgba(20,27,41,0.07)] hover:shadow-[0_24px_56px_rgba(20,27,41,0.14)] transition-all cursor-pointer flex flex-col"
                    >
                      <div className="relative aspect-16/10 overflow-hidden bg-[#F3EDE3] protected-surface">
                        <img
                          src={col.cover}
                          alt={col.title}
                          draggable={false}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#141B29]/55 via-transparent to-transparent" />
                        <span
                          style={{ backgroundColor: col.accent }}
                          className="absolute top-4 left-4 text-[#E2C78E] text-[10px] font-extrabold tracking-widest px-3 py-1 rounded-full shadow-md"
                        >
                          {col.badge}
                        </span>
                        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                          <span className="text-xs font-bold bg-[#141B29]/80 backdrop-blur-xs px-3 py-1 rounded-full">
                            {col.countLabel}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="font-serif text-3xl font-bold text-[#141B29] group-hover:text-[#9B7738] transition-colors mb-2">
                          {col.title}
                        </h3>
                        <p className="text-sm text-[#595F6A] leading-relaxed mb-4">
                          {col.subtitle}
                        </p>

                        {/* Price Range Preview Strip */}
                        <div className="bg-[#F7F2E9] rounded-2xl px-4 py-2.5 border border-[#E5DDD0] mb-5">
                          <div className="text-[10px] font-extrabold tracking-widest uppercase text-[#9B7738] mb-0.5">
                            Available Prices Inside
                          </div>
                          <div className="text-sm font-extrabold text-[#141B29]">
                            {currency === 'INR' ? col.priceSummaryInr : col.priceSummaryUsd}
                          </div>
                        </div>

                        <div className="mt-auto inline-flex items-center gap-2 text-sm font-extrabold text-[#141B29] group-hover:text-[#9B7738] transition-colors">
                          Open Collection &amp; View All Prices
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              /* ---------- VIEW B: INSIDE SELECTED COLLECTION (ALL PRICES & PACKS!) ---------- */
              <motion.div
                key={`inside-${openCollection}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
              >
                {/* Top Navigation Back + Quick Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <button
                    onClick={backToCollections}
                    className="inline-flex items-center gap-2 bg-white border border-[#D4CCC0] hover:border-[#C49C56] text-[#141B29] text-xs font-bold px-4 py-2.5 rounded-full shadow-xs transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#9B7738]" />
                    All Collections
                  </button>

                  <div className="flex flex-wrap gap-2">
                    {COLLECTIONS.map((col) => (
                      <button
                        key={col.id}
                        onClick={() => openCollectionView(col.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          openCollection === col.id
                            ? 'bg-[#141B29] text-[#E2C78E]'
                            : 'bg-white text-[#595F6A] border border-[#DED6CA] hover:border-[#C49C56]'
                        }`}
                      >
                        {col.title.split(' ')[0]} {col.id === 'planners' ? '2027' : col.id === 'cozy' ? 'Coloring' : ''}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Inside Collection Header + Interactive ALL PRICES Bar */}
                {currentColDef && (
                  <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#C49C56]/45 shadow-sm mb-8 space-y-4">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                      <div>
                        <span
                          style={{ backgroundColor: currentColDef.accent }}
                          className="inline-block text-[#E2C78E] text-[10px] font-extrabold tracking-widest px-3 py-1 rounded-full mb-2.5"
                        >
                          {currentColDef.badge}
                        </span>
                        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#141B29]">
                          {currentColDef.title}
                        </h2>
                        <p className="text-sm text-[#595F6A] mt-1.5 max-w-2xl">
                          {currentColDef.subtitle}
                        </p>
                      </div>
                      <div className="text-xs font-semibold text-[#595F6A] shrink-0">
                        Showing <strong className="text-[#141B29] text-sm">{collectionProducts.length}</strong> packs
                      </div>
                    </div>

                    {/* Row 1: Clickable ALL PRICES Pills */}
                    <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#F0EAE0]">
                      <span className="text-[11px] font-extrabold tracking-widest uppercase text-[#9B7738] mr-1">
                        Prices:
                      </span>
                      {currentColDef.priceChips.map((chip, idx) => {
                        const active = activeSize === chip.size;
                        return (
                          <button
                            key={idx}
                            onClick={() => setActiveSize(chip.size)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                              active
                                ? 'bg-[#C49C56] text-[#141B29] shadow-xs'
                                : 'bg-[#F7F2E9] text-[#141B29] hover:bg-[#EAE1D2]'
                            }`}
                          >
                            {currency === 'INR' ? chip.labelInr : chip.labelUsd}
                          </button>
                        );
                      })}
                    </div>

                    {/* Row 2: Topic Filter Pills (only when collection has multiple topics) */}
                    {currentColDef.topics.length > 1 && (
                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#F0EAE0]">
                        <span className="text-[11px] font-extrabold tracking-widest uppercase text-[#9B7738] mr-1">
                          Topic:
                        </span>
                        {TOPIC_FILTERS.filter((tf) => currentColDef.topics.includes(tf.id)).map((tf) => {
                          const active = activeTopic === tf.id;
                          return (
                            <button
                              key={tf.id}
                              onClick={() => setActiveTopic(tf.id)}
                              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#141B29] text-[#E2C78E]'
                                  : 'bg-[#F7F2E9] text-[#454A54] hover:bg-[#EAE1D2]'
                              }`}
                            >
                              {tf.label}
                            </button>
                          );
                        })}
                        {(activeSize !== 'all' || activeTopic !== 'all') && (
                          <button
                            onClick={() => {
                              setActiveSize('all');
                              setActiveTopic('all');
                            }}
                            className="ml-auto text-[11px] font-extrabold text-[#9B7738] hover:underline cursor-pointer"
                          >
                            Reset Filter
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Product Cards Inside Collection */}
                {collectionProducts.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-[#E5DDD0] p-12 text-center">
                    <p className="font-serif text-2xl font-bold text-[#141B29] mb-2">
                      No pack matches that exact filter
                    </p>
                    <button
                      onClick={() => {
                        setActiveSize('all');
                        setActiveTopic('all');
                      }}
                      className="mt-2 bg-[#141B29] text-[#E2C78E] text-xs font-bold px-6 py-2.5 rounded-full cursor-pointer"
                    >
                      Show All Prices in This Category
                    </button>
                  </div>
                ) : (
                  <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                      {collectionProducts.map((product, i) => (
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
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Promotion & Marketing Reels Showcase */}
        <ReelsSection onOpenCollection={(key) => openCollectionView(key)} />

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

            <div className="grid md:grid-cols-3 gap-6">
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
                          f.buyUrl
                            ? window.open(f.buyUrl, '_blank', 'noopener,noreferrer')
                            : setLinkNoticeProduct(f)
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

      <ProductDetailModal
        product={detailProduct}
        currency={currency}
        onClose={() => setDetailProduct(null)}
        onLookInside={handleOpenPreview}
        onMissingLink={(p) => setLinkNoticeProduct(p)}
      />

      <SecureBookPreviewModal
        product={previewProduct}
        currency={currency}
        onClose={() => setPreviewProduct(null)}
        onMissingLink={(p) => setLinkNoticeProduct(p)}
      />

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
                Paste your live PDFCart, SuperProfile, Gumroad, or Etsy URL for{' '}
                <strong className="text-[#141B29]">{linkNoticeProduct.shortTitle}</strong> inside{' '}
                <code className="bg-[#F7F2E9] px-1.5 py-0.5 rounded text-xs font-mono text-[#9B7738]">
                  src/data/products.ts
                </code>{' '}
                (id: <code className="font-mono text-xs">{linkNoticeProduct.id}</code>).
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
