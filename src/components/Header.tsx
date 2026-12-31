import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Menu, MessageCircle, Phone, Shield, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/supabase';

interface HeaderProps {
  onOpenQuote: (defaultInterest?: string) => void;
  onOpenSavedDesigns: () => void;
  onOpenAdmin: () => void;
  savedCount: number;
}

const navLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'OUR DESIGNS', href: '#our-designs' },
  { label: '3D EXPERIENCE', href: '#experience-3d' },
  { label: 'OUR PROJECTS', href: '#our-projects' },
  { label: 'ABOUT US', href: '#about-us' },
  { label: 'CONTACT', href: '#contact' },
];

export function Header({
  onOpenQuote,
  onOpenSavedDesigns,
  onOpenAdmin,
  savedCount,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 border-b border-gold/20 transition-all duration-300 ${
        scrolled ? 'bg-[#FAF7F0]/[0.97] shadow-soft' : 'bg-[#FAF7F0]/[0.94]'
      }`}
    >
      <div className="container-max px-4 sm:px-6 xl:px-8 py-2.5">
        <div className="flex items-center justify-between gap-3">
          <a href="#home" className="flex items-center gap-2.5 shrink-0 group">
            <motion.div
              whileHover={{ rotate: 4, scale: 1.04 }}
              className="w-9 h-9 rounded-xl border border-gold/50 bg-gold/10 flex items-center justify-center shrink-0"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9A6B16" strokeWidth="1.6">
                <path d="M4 18V6L12 11L20 6V18" strokeLinejoin="round" />
                <path d="M4 18L12 13L20 18" strokeOpacity="0.55" />
              </svg>
            </motion.div>
            <div className="leading-tight">
              <div className="font-serif tracking-[0.12em] text-sm font-bold text-[#1C1917] whitespace-nowrap">
                SMR <span className="text-gold">MODULARS</span>
              </div>
              <div className="hidden 2xl:block font-mono text-[8.5px] tracking-[0.14em] text-[#8C6115] uppercase whitespace-nowrap">
                Beyond Interiors. Beyond Imagination.
              </div>
            </div>
          </a>

          <nav className="hidden xl:flex items-center gap-3.5 2xl:gap-5" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] 2xl:text-xs tracking-[0.06em] text-[#44403C] hover:text-gold font-semibold whitespace-nowrap transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <a
              href="tel:7720076066"
              className="hidden 2xl:flex items-center gap-1.5 text-[#1C1917] font-mono text-xs whitespace-nowrap hover:text-gold transition-colors mr-1"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>7720076066</span>
            </a>

            <button
              type="button"
              onClick={onOpenSavedDesigns}
              aria-label="Open saved designs"
              title="Saved & Favorite Designs"
              className="relative p-2 rounded-full border border-gold/25 bg-white/80 hover:border-gold hover:bg-gold/10 text-[#1C1917] transition-colors cursor-pointer"
            >
              <Heart className="w-4 h-4 text-gold" />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center px-1">
                  {savedCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label="Admin Portal"
              title="Admin Portal"
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-full border border-gold/25 bg-white/80 hover:border-gold hover:bg-gold/10 text-[#57534E] hover:text-[#1C1917] text-xs font-medium transition-colors cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5 text-gold" />
              <span className="hidden xl:inline">Admin</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="btn-emerald inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full text-xs px-3.5 py-2 cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span>Book Free Consult</span>
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenSavedDesigns}
              aria-label="Saved designs mobile"
              className="relative p-2 rounded-full border border-gold/25 bg-white/80 text-[#1C1917]"
            >
              <Heart className="w-4 h-4 text-gold" />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {savedCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-md text-[#1C1917] hover:bg-gold/10 transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="xl:hidden mt-3 pb-4 border-t border-gold/20 pt-3 space-y-3">
            <nav className="grid grid-cols-2 sm:grid-cols-3 gap-1.5" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg text-xs font-semibold text-[#1C1917] hover:text-gold hover:bg-gold/10 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-2 border-t border-gold/20 flex flex-wrap items-center justify-between gap-2">
              <a
                href="tel:7720076066"
                className="flex items-center gap-1.5 text-gold font-mono text-xs font-semibold"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>7720076066</span>
              </a>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAdmin();
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-white/80 px-3 py-1.5 text-xs font-medium text-[#1C1917]"
                >
                  <Shield className="w-3.5 h-3.5 text-gold" />
                  <span>Admin</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="btn-emerald rounded-full text-xs py-2 px-4 text-center"
                >
                  Book Free Consult
                </button>
                <a
                  href={buildWhatsAppUrl('Hello SMR Modulars, I would like a quote for my interiors.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-emerald-600/35 bg-emerald-600/10 text-emerald-700 px-3 py-1.5 text-xs font-medium"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
