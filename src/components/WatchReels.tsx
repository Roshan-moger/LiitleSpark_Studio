import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Play } from 'lucide-react';
import { PRODUCTS, type ProductItem } from '../data/products';
import { WATCH_REELS, WATCH_TABS, type WatchTab } from '../data/watchReels';
import { formatPrice } from '../utils/format';

interface WatchReelsProps {
  onLookInside: (product: ProductItem) => void;
}

const itemsFor = (tab: WatchTab) =>
  WATCH_REELS[tab].flatMap((reel) => {
    const product = PRODUCTS.find((p) => p.id === reel.productId);
    return product ? [{ reel, product }] : [];
  });

export default function WatchReels({ onLookInside }: WatchReelsProps) {
  const [tab, setTab] = useState<WatchTab>('planners');
  const [playing, setPlaying] = useState<string | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) =>
    rowRef.current?.scrollBy({ left: dir * rowRef.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <section id="watch" className="scroll-mt-12 py-16 sm:py-20 bg-[#141B29] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold">
              Watch before <span className="italic text-[#E2C78E]">you buy</span>
            </h2>
            <p className="text-sm text-white/75 mt-2 max-w-xl">
              Short videos of the real pages inside each pack. Tap to play with sound.
            </p>
            <div className="flex gap-2 mt-5">
              {WATCH_TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTab(t.id);
                    setPlaying(null);
                    rowRef.current?.scrollTo({ left: 0 });
                  }}
                  aria-pressed={tab === t.id}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors cursor-pointer ${
                    tab === t.id
                      ? 'bg-[#E2C78E] text-[#141B29]'
                      : 'border border-white/30 hover:border-[#E2C78E]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div className="hidden sm:flex gap-2 shrink-0">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                onClick={() => scroll(dir)}
                aria-label={dir === 1 ? 'Next videos' : 'Previous videos'}
                className="p-3 rounded-full border border-white/25 hover:border-[#E2C78E] hover:text-[#E2C78E] transition-colors cursor-pointer"
              >
                {dir === 1 ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
              </button>
            ))}
          </div>
        </div>

        <div ref={rowRef} className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
          {itemsFor(tab).map(({ reel, product }) => {
            const src = `/reels/${tab}/${reel.slug}`;
            return (
              <article key={reel.slug} className="snap-start shrink-0 w-[72vw] max-w-[270px]">
                <div className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-[#1F2A3E]">
                  {playing === reel.slug ? (
                    <video
                      src={`${src}.mp4`}
                      poster={`${src}.jpg`}
                      autoPlay
                      controls
                      playsInline
                      controlsList="nodownload"
                      onEnded={() => setPlaying(null)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <button
                      onClick={() => setPlaying(reel.slug)}
                      aria-label={`Play the ${reel.name} video`}
                      className="group absolute inset-0 w-full h-full cursor-pointer"
                    >
                      <img src={`${src}.jpg`} alt="" loading="lazy" className="w-full h-full object-cover" />
                      <span className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-[#141B29] text-[#E2C78E] flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                        <Play className="w-5 h-5 ml-0.5 fill-current" />
                      </span>
                    </button>
                  )}
                </div>
                <div className="flex items-baseline justify-between gap-2 mt-4">
                  <h3 className="font-serif text-xl font-bold">{reel.name}</h3>
                  <span className="font-extrabold text-[#E2C78E]">
                    {formatPrice(product.priceInr)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <button
                    onClick={() => {
                      setPlaying(null);
                      onLookInside(product);
                    }}
                    className="py-2.5 rounded-full border border-white/30 hover:border-[#E2C78E] text-xs font-bold transition-colors cursor-pointer"
                  >
                    Look inside
                  </button>
                  <a
                    href={product.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#C49C56] hover:bg-[#D7B26B] text-[#141B29] text-xs font-bold transition-colors"
                  >
                    Buy now
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
