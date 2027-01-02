import { Sparkles, Instagram, Facebook, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-[#141B29] text-white border-t border-[#C49C56]/30 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <img
              src={SITE_CONFIG.logoDark}
              alt={SITE_CONFIG.brandName}
              className="w-12 h-12 rounded-full ring-2 ring-[#C49C56]/70"
            />
            <div>
              <div className="font-serif text-2xl font-bold text-white">LittleSpark Studio</div>
              <div className="text-[10px] tracking-[0.25em] text-[#E2C78E] font-bold uppercase">
                Digital Creative Studio
              </div>
            </div>
          </div>
          <p className="text-sm text-white/70 max-w-md leading-relaxed">
            {SITE_CONFIG.tagline} Every PDF is crafted for crisp printing at home or effortless
            tablet journaling — with new digital products added regularly.
          </p>
          <div className="flex items-center gap-3 pt-1">
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/10 hover:bg-[#C49C56] hover:text-[#141B29] transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            {SITE_CONFIG.socials.facebook && (
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/10 hover:bg-[#C49C56] hover:text-[#141B29] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            )}
            <a
              href={SITE_CONFIG.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/10 hover:bg-[#C49C56] hover:text-[#141B29] transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.socials.email}`}
              className="p-2.5 rounded-full bg-white/10 hover:bg-[#C49C56] hover:text-[#141B29] transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#E2C78E] mb-4">
            Collections
          </h4>
          <ul className="space-y-2.5 text-sm text-white/75">
            <li><a href={SITE_CONFIG.storeUrl} target="_blank" rel="noopener noreferrer" className="text-[#E2C78E] font-semibold hover:underline">Full Store (pdfcart.in/@roshanmoger)</a></li>
            <li><a href="#shop" className="hover:text-[#E2C78E] transition-colors">200 Mandalas (Pen &amp; Pencil Filling)</a></li>
            <li><a href="#shop" className="hover:text-[#E2C78E] transition-colors">Kids Drawing Packs (₹20–₹199)</a></li>
            <li><a href="#shop" className="hover:text-[#E2C78E] transition-colors">2027 Planners &amp; Vision Board</a></li>
            <li><a href="#shop" className="hover:text-[#E2C78E] transition-colors">Cozy Bold &amp; Easy Coloring (200)</a></li>
            <li><a href="#freebies" className="hover:text-[#E2C78E] transition-colors">Free Sample PDFs</a></li>
            <li><a href="#faq" className="hover:text-[#E2C78E] transition-colors">FAQ &amp; Print Help</a></li>
          </ul>
        </div>

        {/* License & Protection */}
        <div>
          <h4 className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#E2C78E] mb-4">
            Digital Terms
          </h4>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-xs text-white/75 space-y-2 leading-relaxed">
            <div className="flex items-center gap-2 text-[#E2C78E] font-bold">
              <ShieldCheck className="w-4 h-4" />
              Instant Digital Delivery
            </div>
            <p>
              All products are digital PDF downloads — no physical item is shipped. Personal &amp;
              single-household/classroom printing welcome; please do not resell or share original
              files.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-4 text-center text-xs text-white/55">
        <span className="inline-flex items-center gap-1.5">
          © {new Date().getFullYear()} {SITE_CONFIG.brandName} · Made with
          <Sparkles className="w-3.5 h-3.5 text-[#E2C78E]" />
          for calm &amp; creativity.
        </span>
      </div>
    </footer>
  );
}
