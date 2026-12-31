import { Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/supabase';

export function Footer() {
  return (
    <footer className="bg-[#F4EFE4]/88 backdrop-blur-md border-t border-gold/25 text-[#1C1917] py-12 px-4 sm:px-8">
      <div className="container-max">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4 text-[#1C1917]">
              SMR <span className="text-gold">Modulars</span>
            </h3>
            <p className="text-[#57534E] text-sm leading-relaxed">
              Beyond Interiors. Beyond Imagination. 13+ years of interior designing &amp; modular
              furniture craftsmanship, 37+ completed projects, and our wood manufacturing factory in
              Mysore—serving Hyderabad and surrounding areas.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[#1C1917]">Quick Links</h4>
            <div className="space-y-2">
              <a
                href="#home"
                className="block text-[#57534E] hover:text-gold transition-colors duration-300 text-sm"
              >
                Home
              </a>
              <a
                href="#our-designs"
                className="block text-[#57534E] hover:text-gold transition-colors duration-300 text-sm"
              >
                Our Designs
              </a>
              <a
                href="#experience-3d"
                className="block text-[#57534E] hover:text-gold transition-colors duration-300 text-sm"
              >
                3D Experience
              </a>
              <a
                href="#our-projects"
                className="block text-[#57534E] hover:text-gold transition-colors duration-300 text-sm"
              >
                Our Projects
              </a>
              <a
                href="#about-us"
                className="block text-[#57534E] hover:text-gold transition-colors duration-300 text-sm"
              >
                About Us
              </a>
              <a
                href="#contact"
                className="block text-[#57534E] hover:text-gold transition-colors duration-300 text-sm"
              >
                Contact
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-[#1C1917]">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="tel:7720076066"
                className="flex items-center gap-2 text-[#57534E] hover:text-gold transition-colors duration-300 text-sm"
              >
                <Phone className="w-4 h-4 text-gold" />
                <span>7720076066</span>
              </a>
              <a
                href="mailto:infosmrinteriors@gmail.com"
                className="flex items-center gap-2 text-[#57534E] hover:text-gold transition-colors duration-300 text-sm"
              >
                <Mail className="w-4 h-4 text-gold" />
                <span>infosmrinteriors@gmail.com</span>
              </a>
            </div>

            <div className="flex gap-3 mt-4">
              <a
                href={buildWhatsAppUrl('Hello SMR Modulars! I would like to enquire about interior design.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="p-2.5 rounded-lg bg-gold/10 border border-gold/20 hover:bg-emerald-600 text-[#1C1917] hover:text-white transition-colors duration-300"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SMR Modulars on Instagram"
                className="p-2.5 rounded-lg bg-gold/10 border border-gold/20 hover:bg-gold hover:text-white text-[#1C1917] transition-colors duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="tel:7720076066"
                aria-label="Call SMR Modulars"
                className="p-2.5 rounded-lg bg-gold/10 border border-gold/20 hover:bg-gold hover:text-white text-[#1C1917] transition-colors duration-300"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/20 pt-8 text-center">
          <p className="text-[#57534E] text-sm">
            © {new Date().getFullYear()} SMR Modulars. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
