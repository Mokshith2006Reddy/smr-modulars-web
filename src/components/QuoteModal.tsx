import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Send, X } from 'lucide-react';
import { buildWhatsAppUrl, supabase } from '../lib/supabase';
import type { Project } from '../types/database';

interface QuoteModalProps {
  open: boolean;
  project?: Project | null;
  defaultInterest?: string;
  onClose: () => void;
}

export function QuoteModal({ open, project, defaultInterest, onClose }: QuoteModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [serviceInterest, setServiceInterest] = useState('Modular Kitchen');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    setSubmittedText(null);
    if (project) {
      setServiceInterest(project.category);
      setMessage(`I would like a quote similar to "${project.project_name}".`);
    } else if (defaultInterest) {
      const lower = defaultInterest.toLowerCase();
      if (lower.startsWith('whole home') || lower.startsWith('package ') || lower.includes('full home')) {
        setServiceInterest('Full Home Interior');
      } else if (lower.includes('kitchen')) {
        setServiceInterest('Modular Kitchen');
      } else if (lower.includes('wardrobe')) {
        setServiceInterest('Wardrobes');
      } else if (lower.includes('tv')) {
        setServiceInterest('TV Units');
      } else if (lower.includes('living')) {
        setServiceInterest('Living Room');
      } else if (lower.includes('pop')) {
        setServiceInterest('POP Design');
      } else if (lower.includes('bedroom')) {
        setServiceInterest('Bedroom');
      } else if (lower.includes('bathroom')) {
        setServiceInterest('Bathroom');
      } else {
        setServiceInterest('Full Home Interior');
      }
      const isDetailedSpec =
        defaultInterest.includes('(') ||
        defaultInterest.startsWith('Package ') ||
        defaultInterest.length > 26;
      setMessage(isDetailedSpec ? `Interested in ${defaultInterest}.` : '');
    }
  }, [open, project, defaultInterest]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = customerName.trim();
    const trimmedPhone = phoneNumber.trim();
    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from('enquiries').insert({
        customer_name: trimmedName,
        phone_number: trimmedPhone,
        email: email.trim() || null,
        project_id: project?.id ?? null,
        project_name: project?.project_name ?? null,
        service_interest: serviceInterest,
        message: message.trim() || null,
        source: project ? 'project_gallery_quote' : 'header_quote_modal',
      });

      if (error) throw error;

      setSubmittedText(
        `Hello SMR Modulars! Name: ${trimmedName}, Phone: ${trimmedPhone}, Interest: ${
          project ? project.project_name : serviceInterest
        }. ${message.trim()}`
      );
      setCustomerName('');
      setPhoneNumber('');
      setEmail('');
    } catch (err) {
      console.error('Quote modal submission error:', err);
      setErrorMsg('Could not submit right now. Please try WhatsApp below.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Request a Free Quote"
      className="fixed inset-0 z-50 bg-stone-900/45 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-panel rounded-2xl border border-gold/30 shadow-elevated w-full max-w-lg overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#FAF7F0]/90 border-b border-gold/20">
          <div>
            <p className="text-xs uppercase tracking-wider text-gold font-semibold">
              Free Consultation &amp; Factory Quote
            </p>
            <h3 className="text-xl font-serif font-bold text-[#1C1917]">
              {project ? `Quote: ${project.project_name}` : 'Get Your Custom Quote'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="p-1.5 rounded-full text-foreground/80 hover:bg-gold/15 hover:text-[#1C1917] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedText ? (
            <div className="space-y-4 text-center py-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="text-xl font-serif font-bold text-foreground">
                Thank You! Request Received
              </h4>
              <p className="text-sm text-muted-foreground">
                Our SMR Modulars design team will contact you shortly with tailored layout and
                factory pricing options.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(submittedText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-4 text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 rounded-md border border-border py-2.5 px-4 text-sm font-medium hover:bg-secondary cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full h-10 rounded-md border border-border bg-secondary px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="e.g. 7720076066"
                    className="w-full h-10 rounded-md border border-border bg-secondary px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Email (optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-10 rounded-md border border-border bg-secondary px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">
                  Requirement Category
                </label>
                <select
                  value={serviceInterest}
                  onChange={(e) => setServiceInterest(e.target.value)}
                  className="w-full h-10 rounded-md border border-border bg-secondary px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="Modular Kitchen">Modular Kitchen</option>
                  <option value="Wardrobes">Wardrobe Design</option>
                  <option value="TV Units">TV Unit Design</option>
                  <option value="POP Design">POP Ceiling Design</option>
                  <option value="Living Room">Living Room Interiors</option>
                  <option value="Bedroom">Master Bedroom Suite</option>
                  <option value="Bathroom">Bathroom Vanity &amp; Storage</option>
                  <option value="Full Home Interior">Full Home Interior</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">
                  Project Details / Location
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share property type (2BHK/3BHK/Villa), city, or dimensions..."
                  className="w-full rounded-md border border-border bg-secondary px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-y"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-sm text-destructive font-medium">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-accent w-full inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending...' : 'Request Free Quote'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
