import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import type { Currency } from '../utils/format';

interface NavbarProps {
  currency: Currency;
  onToggleCurrency: () => void;
}

const LINKS = [
  { href: '#shop', label: 'Shop All' },
  { href: '#reels', label: 'Promo Reels' },
  { href: '#bundles', label: 'Best Value' },
  { href: '#freebies', label: 'Freebies' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar({ currency, onToggleCurrency }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 no-print">
      {/* Top Announcement Bar */}
      <div className="bg-[#141B29] text-[#E2C78E] text-[11px] sm:text-xs font-medium py-2 px-4 text-center tracking-wide border-b border-[#C49C56]/25">
        <span className="inline-flex items-center gap-1.5 justify-center">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{SITE_CONFIG.announcement}</span>
        </span>
      </div>

      {/* Main Nav */}
      <nav
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#F7F2E9]/92 backdrop-blur-md shadow-[0_8px_30px_rgba(20,27,41,0.08)] border-[#C49C56]/30'
            : 'bg-[#F7F2E9]/80 backdrop-blur-sm border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <img
              src={SITE_CONFIG.logoDark}
              alt={SITE_CONFIG.brandName}
              className="w-10 h-10 rounded-full ring-2 ring-[#C49C56]/60 group-hover:scale-105 transition-transform"
            />
            <div className="leading-tight">
              <div className="font-serif text-xl sm:text-2xl font-bold text-[#141B29] tracking-tight">
                LittleSpark
              </div>
              <div className="text-[9px] font-bold tracking-[0.26em] text-[#9B7738] -mt-0.5">
                STUDIO
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-[#141B29]/80">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative hover:text-[#141B29] transition-colors after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 after:bg-[#C49C56] hover:after:w-full after:transition-all"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={onToggleCurrency}
              title="Switch Currency"
              className="flex items-center bg-white border border-[#D4CCC0] rounded-full p-0.5 text-[11px] font-bold shadow-xs hover:border-[#C49C56] transition-colors cursor-pointer"
            >
              <span
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  currency === 'INR'
                    ? 'bg-[#141B29] text-[#E2C78E]'
                    : 'text-[#6B7078]'
                }`}
              >
                ₹ INR
              </span>
              <span
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  currency === 'USD'
                    ? 'bg-[#141B29] text-[#E2C78E]'
                    : 'text-[#6B7078]'
                }`}
              >
                $ USD
              </span>
            </button>

            <a
              href={SITE_CONFIG.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#141B29] text-[#F7F2E9] hover:bg-[#1F2A3E] text-xs font-semibold px-4 py-2.5 rounded-full transition-all hover:shadow-lg cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#E2C78E]" />
              Visit PDFCart Store
            </a>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-full border border-[#D4CCC0] bg-white text-[#141B29] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-[#F7F2E9] border-t border-[#D4CCC0]"
            >
              <div className="px-5 py-4 flex flex-col gap-3">
                {LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm font-semibold text-[#141B29] py-1.5 border-b border-[#E5DEC9]/60"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
