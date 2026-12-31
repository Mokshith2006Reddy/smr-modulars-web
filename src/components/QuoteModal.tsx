import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Calendar, CheckCircle2, FileUp, MessageCircle, Send, X } from 'lucide-react';
import { buildWhatsAppUrl, supabase } from '../lib/supabase';
import type { Project } from '../types/database';
import type { ShowroomConfig } from '../types/showroom';

interface QuoteModalProps {
  open: boolean;
  project?: Project | null;
  defaultInterest?: string;
  designConfig?: ShowroomConfig | null;
  onClose: () => void;
}

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

export function QuoteModal({
  open,
  project,
  defaultInterest,
  designConfig,
  onClose,
}: QuoteModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [propertyType, setPropertyType] = useState('Apartment (3BHK)');
  const [propertySize, setPropertySize] = useState('');
  const [budget, setBudget] = useState('₹10L – ₹18L');
  const [preferredDate, setPreferredDate] = useState('');
  const [serviceInterest, setServiceInterest] = useState('Complete Home Interiors');
  const [message, setMessage] = useState('');
  const [floorPlanFile, setFloorPlanFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    setSubmittedText(null);
    setFloorPlanFile(null);
    if (project) {
      setServiceInterest(project.category);
      setMessage(`I would like a quotation similar to "${project.project_name}".`);
    } else if (defaultInterest) {
      const lower = defaultInterest.toLowerCase();
      if (lower.includes('kitchen')) {
        setServiceInterest('Modular Kitchen Design');
      } else if (lower.includes('wardrobe')) {
        setServiceInterest('Wardrobe Design');
      } else if (lower.includes('tv')) {
        setServiceInterest('TV Unit Design');
      } else if (lower.includes('living')) {
        setServiceInterest('Living Room Design');
      } else if (lower.includes('pop') || lower.includes('ceiling')) {
        setServiceInterest('False Ceiling and POP Design');
      } else if (lower.includes('bedroom')) {
        setServiceInterest('Bedroom Interiors');
      } else {
        setServiceInterest('Complete Home Interiors');
      }
      setMessage(defaultInterest.length > 22 ? `Requested spec: ${defaultInterest}` : '');
    }
  }, [open, project, defaultInterest]);

  if (!open) return null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (file && file.size > 10 * 1024 * 1024) {
      setErrorMsg('Floor plan file must be 10 MB or smaller.');
      return;
    }
    setFloorPlanFile(file);
  };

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
      let floorPlanPath: string | null = null;
      if (floorPlanFile) {
        const uploadPath = `customer-leads/${Date.now()}-quote-${sanitizeFileName(
          floorPlanFile.name
        )}`;
        const { data: upData, error: upError } = await supabase.storage
          .from('smr-uploads')
          .upload(uploadPath, floorPlanFile, { cacheControl: '3600', upsert: false });
        if (upError) throw upError;
        floorPlanPath = upData.path;
      }

      const { error } = await supabase.from('enquiries').insert({
        customer_name: trimmedName,
        phone_number: trimmedPhone,
        email: email.trim() || null,
        city: city.trim() || 'Hyderabad',
        property_type: propertyType,
        property_size: propertySize.trim() || null,
        budget,
        preferred_date: preferredDate || null,
        floor_plan_path: floorPlanPath,
        project_id: project?.id ?? null,
        project_name: project?.project_name ?? null,
        service_interest: serviceInterest,
        design_config_json: designConfig
          ? (designConfig as unknown as Record<string, unknown>)
          : null,
        message: message.trim() || null,
        source: designConfig
          ? '3d_showroom_quote'
          : project
          ? 'project_gallery_quote'
          : 'header_quote_modal',
      });

      if (error) throw error;

      setSubmittedText(
        `Hello SMR Modulars! Name: ${trimmedName}, Phone: ${trimmedPhone}, City: ${city}, Property: ${propertyType}${
          propertySize ? ` (${propertySize})` : ''
        }, Requirement: ${project ? project.project_name : serviceInterest}, Budget: ${budget}. ${message.trim()}`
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
      aria-label="Request a Free Quotation"
      className="fixed inset-0 z-50 bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-panel rounded-2xl border border-gold/30 shadow-elevated w-full max-w-xl max-h-[92vh] overflow-y-auto bg-[#FAF7F0]">
        <div className="flex items-center justify-between px-6 py-4 bg-[#1C1917] text-white border-b border-gold/25">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#F0D08A] font-semibold">
              Free Consultation &amp; Quotation Request
            </p>
            <h3 className="text-xl font-serif font-bold text-white">
              {project ? `Quote: ${project.project_name}` : 'Request Custom Quotation'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="p-1.5 rounded-full text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedText ? (
            <div className="space-y-4 text-center py-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="text-xl font-serif font-bold text-[#1C1917]">
                Quotation Request Saved!
              </h4>
              <p className="text-sm text-[#57534E]">
                Our SMR Modulars team has logged your project details and will reach out to schedule
                a site visit.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(submittedText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-4 text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 rounded-lg border border-gold/30 py-2.5 px-4 text-sm font-medium hover:bg-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full h-10 rounded-lg border border-gold/30 bg-white px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="e.g. 7720076066"
                    className="w-full h-10 rounded-lg border border-gold/30 bg-white px-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-10 rounded-lg border border-gold/30 bg-white px-3 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Hyderabad"
                    className="w-full h-10 rounded-lg border border-gold/30 bg-white px-3 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Property Size
                  </label>
                  <input
                    type="text"
                    value={propertySize}
                    onChange={(e) => setPropertySize(e.target.value)}
                    placeholder="e.g. 1650 sq.ft"
                    className="w-full h-10 rounded-lg border border-gold/30 bg-white px-3 text-xs"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Property Type
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full h-10 rounded-lg border border-gold/30 bg-white px-2.5 text-xs"
                  >
                    <option>Apartment (2BHK)</option>
                    <option>Apartment (3BHK)</option>
                    <option>Apartment (4BHK+)</option>
                    <option>Independent House</option>
                    <option>Duplex Villa</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">Budget</label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full h-10 rounded-lg border border-gold/30 bg-white px-2.5 text-xs"
                  >
                    <option>₹3L – ₹6L</option>
                    <option>₹6L – ₹10L</option>
                    <option>₹10L – ₹18L</option>
                    <option>₹18L – ₹30L</option>
                    <option>₹30L+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Consult Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-3.5 h-3.5 text-gold absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full h-10 rounded-lg border border-gold/30 bg-white pl-8 pr-2 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1">
                  Interior Requirements
                </label>
                <select
                  value={serviceInterest}
                  onChange={(e) => setServiceInterest(e.target.value)}
                  className="w-full h-10 rounded-lg border border-gold/30 bg-white px-3 text-sm"
                >
                  <option>Complete Home Interiors</option>
                  <option>Modular Kitchen Design</option>
                  <option>Wardrobe Design</option>
                  <option>Living Room Design</option>
                  <option>TV Unit Design</option>
                  <option>Bedroom Interiors</option>
                  <option>False Ceiling and POP Design</option>
                  <option>Custom Furniture</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1">
                  Project Notes
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Any layout notes, preferred finishes, or location details..."
                  className="w-full rounded-lg border border-gold/30 bg-white px-3 py-2 text-sm resize-y"
                />
              </div>

              <label className="flex items-center gap-2 rounded-lg border border-dashed border-gold/45 bg-white px-3 py-2 text-xs text-[#44403C] cursor-pointer">
                <FileUp className="w-4 h-4 text-gold shrink-0" />
                <span className="truncate">
                  {floorPlanFile ? floorPlanFile.name : 'Attach Floor Plan (PDF / JPG / PNG, optional)'}
                </span>
                <input
                  type="file"
                  accept=".pdf,image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              {errorMsg && (
                <p role="alert" className="text-sm text-red-700 font-medium">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-accent w-full py-3 inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Submitting...' : 'Submit Quotation Request'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
