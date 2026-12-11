import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/supabase';

interface HeaderProps {
  onOpenQuote: (defaultInterest?: string) => void;
}

const navLinks = [
  { label: 'Home', href: '#home' },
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

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 border-b border-border transition-all duration-300 ${
        scrolled
          ? 'bg-background/95 backdrop-blur-md shadow-soft'
          : 'bg-background/90 backdrop-blur-md'
      }`}
    >
      <div className="container-max px-4 sm:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl md:text-3xl font-serif font-bold text-primary">
              SMR <span className="text-gold">Modulars</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-foreground/80 hover:text-primary font-medium whitespace-nowrap transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href="tel:7720076066"
              className="flex items-center gap-2 text-primary font-medium whitespace-nowrap hover:text-gold transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>7720076066</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium h-10 px-5 py-2 btn-accent cursor-pointer"
            >
              Get Quote
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md text-foreground hover:bg-secondary transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-border pt-4 space-y-3">
            <nav className="flex flex-col space-y-2" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="px-2 py-2 rounded-md text-foreground/85 hover:text-primary hover:bg-secondary font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-2 border-t border-border flex flex-col gap-3">
              <a
                href="tel:7720076066"
                className="flex items-center gap-2 px-2 py-1 text-primary font-medium"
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
                  className="flex-1 btn-accent text-sm py-2.5 px-4 text-center"
                >
                  Get Quote
                </button>
                <a
                  href={buildWhatsAppUrl(
                    'Hello SMR Modulars, I would like a free interior design consultation.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors"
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
