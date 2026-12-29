import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/supabase';

interface HeaderProps {
  onOpenQuote: (defaultInterest?: string) => void;
}

const navLinks = [
  { label: '3D Studio', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onOpenQuote }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 border-b border-white/10 transition-all duration-300 ${
        scrolled
          ? 'bg-[#06080C]/90 backdrop-blur-xl shadow-medium'
          : 'bg-[#06080C]/70 backdrop-blur-lg'
      }`}
    >
      <div className="container-max px-4 sm:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-xl border border-gold/50 bg-gold/10 flex items-center justify-center shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D4A853" strokeWidth="1.6">
                <path d="M4 18V6L12 11L20 6V18" strokeLinejoin="round" />
                <path d="M4 18L12 13L20 18" strokeOpacity="0.5" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="font-serif tracking-[0.16em] text-sm md:text-base font-semibold text-[#F5F5F7]">
                SMR <span className="text-gold">MODULARS</span>
              </div>
              <div className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">
                Own Mysore Plywood Unit
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-300 hover:text-gold font-medium whitespace-nowrap transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href="tel:7720076066"
              className="flex items-center gap-2 text-slate-200 font-mono text-xs whitespace-nowrap hover:text-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>7720076066</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="btn-emerald inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-xs md:text-sm px-5 py-2 cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>Book Free Consult</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md text-slate-200 hover:bg-white/10 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden mt-3 pb-4 border-t border-white/10 pt-4 space-y-3">
            <nav className="flex flex-col space-y-1.5" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg text-slate-200 hover:text-gold hover:bg-white/5 font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-2 border-t border-white/10 flex flex-col gap-3">
              <a
                href="tel:7720076066"
                className="flex items-center gap-2 px-3 py-1 text-gold font-mono text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>7720076066</span>
              </a>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="flex-1 btn-emerald rounded-full text-sm py-2.5 px-4 text-center"
                >
                  Book Free Consult
                </button>
                <a
                  href={buildWhatsAppUrl('Hello SMR Modulars, I would like a quote for my interiors.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 px-4 py-2.5 text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" />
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
