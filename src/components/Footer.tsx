import { Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/supabase';

export function Footer() {
  return (
    <footer className="bg-[#06080C]/75 backdrop-blur-md border-t border-white/10 text-cream py-12 px-4 sm:px-8">
      <div className="container-max">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">
              SMR <span className="text-gold">Modulars</span>
            </h3>
            <p className="text-cream/70 text-sm leading-relaxed">
              Transforming spaces with 15+ years of excellence. Own Mysore plywood manufacturing
              unit, certified architects, and 10-year written assurance on plywood.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a
                href="#home"
                className="block text-cream/70 hover:text-gold transition-colors duration-300 text-sm"
              >
                Home
              </a>
              <a
                href="#about"
                className="block text-cream/70 hover:text-gold transition-colors duration-300 text-sm"
              >
                About
              </a>
              <a
                href="#why-us"
                className="block text-cream/70 hover:text-gold transition-colors duration-300 text-sm"
              >
                Why Us
              </a>
              <a
                href="#pricing"
                className="block text-cream/70 hover:text-gold transition-colors duration-300 text-sm"
              >
                Pricing
              </a>
              <a
                href="#projects"
                className="block text-cream/70 hover:text-gold transition-colors duration-300 text-sm"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="block text-cream/70 hover:text-gold transition-colors duration-300 text-sm"
              >
                Contact
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="tel:7720076066"
                className="flex items-center gap-2 text-cream/70 hover:text-gold transition-colors duration-300 text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>7720076066</span>
              </a>
              <a
                href="mailto:infosmrinteriors@gmail.com"
                className="flex items-center gap-2 text-cream/70 hover:text-gold transition-colors duration-300 text-sm"
              >
                <Mail className="w-4 h-4" />
                <span>infosmrinteriors@gmail.com</span>
              </a>
            </div>

            <div className="flex gap-3 mt-4">
              <a
                href={buildWhatsAppUrl('Hello SMR Modulars! I would like to enquire about interior design.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="p-2.5 rounded-lg bg-cream/10 hover:bg-emerald-600/80 text-cream/80 hover:text-white transition-colors duration-300"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SMR Modulars on Instagram"
                className="p-2.5 rounded-lg bg-cream/10 hover:bg-gold/20 text-cream/80 hover:text-gold transition-colors duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="tel:7720076066"
                aria-label="Call SMR Modulars"
                className="p-2.5 rounded-lg bg-cream/10 hover:bg-gold/20 text-cream/80 hover:text-gold transition-colors duration-300"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/20 pt-8 text-center">
          <p className="text-cream/60 text-sm">
            © {new Date().getFullYear()} SMR Modulars. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
