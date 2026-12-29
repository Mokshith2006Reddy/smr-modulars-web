import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { buildWhatsAppUrl, supabase } from '../lib/supabase';

export function Contact() {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [serviceInterest, setServiceInterest] = useState('Modular Kitchen');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = customerName.trim();
    const trimmedPhone = phoneNumber.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      setErrorMsg('Please enter a valid phone number (7–15 digits).');
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from('enquiries').insert({
        customer_name: trimmedName,
        phone_number: trimmedPhone,
        email: email.trim() || null,
        service_interest: serviceInterest,
        message: message.trim() || null,
        source: 'contact_form',
      });

      if (error) {
        throw error;
      }

      const summary = `Hello SMR Modulars! My name is ${trimmedName} (${trimmedPhone}). I am interested in ${serviceInterest}.${
        message.trim() ? ` Details: ${message.trim()}` : ''
      }`;
      setSubmittedSummary(summary);
      setCustomerName('');
      setEmail('');
      setPhoneNumber('');
      setMessage('');
    } catch (err) {
      console.error('Failed to submit enquiry:', err);
      setErrorMsg(
        'Unable to submit your enquiry right now. Please try again or reach us directly on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-obsidian-elevated relative overflow-hidden border-t border-gold/20">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-gold font-medium mb-2">Get In Touch</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1C1917] mb-6">
              Let&apos;s Create Something Beautiful Together
            </h2>
            <p className="text-[#44403C] leading-relaxed mb-8">
              Ready to transform your space? Contact us today for a free consultation. Our team is
              here to help bring your vision to life.
            </p>

            <div className="space-y-6">
              <a href="tel:7720076066" className="flex items-center gap-4 group">
                <div className="p-3 rounded-lg bg-gold/10 border border-gold/25 group-hover:bg-gold/20 group-hover:border-gold/50 transition-colors duration-300">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Phone</p>
                  <p className="text-[#1C1917] font-semibold group-hover:text-gold transition-colors">
                    7720076066
                  </p>
                </div>
              </a>

              <a href="mailto:infosmrinteriors@gmail.com" className="flex items-center gap-4 group">
                <div className="p-3 rounded-lg bg-gold/10 border border-gold/25 group-hover:bg-gold/20 group-hover:border-gold/50 transition-colors duration-300">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Email</p>
                  <p className="text-[#1C1917] font-semibold group-hover:text-gold transition-colors">
                    infosmrinteriors@gmail.com
                  </p>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Hello SMR Modulars, I would like to schedule a consultation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="p-3 rounded-lg bg-emerald-600/15 border border-emerald-600/30 group-hover:bg-emerald-600/25 transition-colors duration-300">
                  <MessageCircle className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">WhatsApp Consultation</p>
                  <p className="text-[#1C1917] font-semibold group-hover:text-emerald-700 transition-colors">
                    Chat with our design team →
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-gold/10 border border-gold/25">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Service Area</p>
                  <p className="text-[#1C1917] font-semibold">
                    Own Mysore Plywood Unit · Pan-India Delivery
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="card-elevated p-8">
            <h3 className="text-xl font-serif font-semibold text-foreground mb-6">
              Send us a Message
            </h3>

            {submittedSummary ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-emerald-950 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif font-semibold text-lg text-emerald-950">
                      Enquiry Saved Successfully!
                    </h4>
                    <p className="text-sm text-emerald-800 mt-1">
                      Thank you for contacting SMR Modulars. Our design specialist will call you
                      shortly.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(submittedSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Also Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="px-4 py-2.5 rounded-md border border-border text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your Name *"
                    aria-label="Your Name"
                    className="flex h-11 w-full rounded-md border border-border bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email (optional)"
                    aria-label="Your Email"
                    className="flex h-11 w-full rounded-md border border-border bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Phone Number *"
                    aria-label="Phone Number"
                    className="flex h-11 w-full rounded-md border border-border bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <select
                    value={serviceInterest}
                    onChange={(e) => setServiceInterest(e.target.value)}
                    aria-label="Service Interest"
                    className="flex h-11 w-full rounded-md border border-border bg-secondary px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="Modular Kitchen">Modular Kitchen</option>
                    <option value="Wardrobes">Wardrobe Design</option>
                    <option value="TV Units">TV Unit Design</option>
                    <option value="POP Design">POP Ceiling Design</option>
                    <option value="Full Home Interior">Full Home Interior</option>
                    <option value="Bedroom / Living">Bedroom &amp; Living Room</option>
                  </select>
                </div>

                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your project (e.g., 3BHK flat, dimensions, location)..."
                  aria-label="Tell us about your project"
                  className="flex w-full rounded-md border border-border bg-secondary px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-y"
                />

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
                  <span>{submitting ? 'Submitting...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
