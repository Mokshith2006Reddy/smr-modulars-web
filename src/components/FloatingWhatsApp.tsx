import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/supabase';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(
        'Hello SMR Modulars! I visited your website and would like to discuss an interior design project.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SMR Modulars on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 shadow-elevated transition-all duration-300 hover:scale-105"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline text-sm font-medium">WhatsApp Us</span>
    </a>
  );
}
