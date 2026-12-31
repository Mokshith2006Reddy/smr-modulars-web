import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Calendar,
  CheckCircle2,
  FileUp,
  ImagePlus,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, supabase } from '../lib/supabase';

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

export function Contact() {
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [propertyType, setPropertyType] = useState('Apartment (3BHK)');
  const [propertySize, setPropertySize] = useState('');
  const [serviceInterest, setServiceInterest] = useState('Complete Home Interiors');
  const [budget, setBudget] = useState('₹10L – ₹18L');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');

  const [floorPlanFile, setFloorPlanFile] = useState<File | null>(null);
  const [roomPhotoFile, setRoomPhotoFile] = useState<File | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const uploadLeadFile = async (file: File, prefix: string): Promise<string | null> => {
    const path = `customer-leads/${Date.now()}-${prefix}-${sanitizeFileName(file.name)}`;
    const { data, error } = await supabase.storage
      .from('smr-uploads')
      .upload(path, file, { cacheControl: '3600', upsert: false });
    if (error) {
      throw new Error(`Upload failed (${file.name}): ${error.message}`);
    }
    return data.path;
  };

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
      let floorPlanPath: string | null = null;
      let roomPhotoPath: string | null = null;

      if (floorPlanFile) {
        floorPlanPath = await uploadLeadFile(floorPlanFile, 'floorplan');
      }
      if (roomPhotoFile) {
        roomPhotoPath = await uploadLeadFile(roomPhotoFile, 'room');
      }

      const { error } = await supabase.from('enquiries').insert({
        customer_name: trimmedName,
        phone_number: trimmedPhone,
        email: email.trim() || null,
        city: city.trim() || 'Hyderabad',
        property_type: propertyType,
        property_size: propertySize.trim() || null,
        service_interest: serviceInterest,
        budget,
        preferred_date: preferredDate || null,
        floor_plan_path: floorPlanPath,
        room_photo_path: roomPhotoPath,
        message: message.trim() || null,
        source: 'contact_consultation_form',
      });

      if (error) throw error;

      const summary = `Hello SMR Modulars! My name is ${trimmedName} (${trimmedPhone}) in ${
        city || 'Hyderabad'
      }. Property: ${propertyType}${propertySize ? ` (${propertySize})` : ''}. Requirement: ${serviceInterest}, Budget: ${budget}${
        preferredDate ? `, Preferred Consult Date: ${preferredDate}` : ''
      }.${message.trim() ? ` Notes: ${message.trim()}` : ''}`;

      setSubmittedSummary(summary);
      setCustomerName('');
      setPhoneNumber('');
      setEmail('');
      setPropertySize('');
      setPreferredDate('');
      setMessage('');
      setFloorPlanFile(null);
      setRoomPhotoFile(null);
    } catch (err) {
      console.error('Failed to submit enquiry:', err);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to submit your enquiry right now. Please try WhatsApp below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleFileChange =
    (setter: (f: File | null) => void) => (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0] ?? null;
      if (file && file.size > 10 * 1024 * 1024) {
        setErrorMsg('Uploaded files must be 10 MB or smaller.');
        return;
      }
      setter(file);
    };

  return (
    <section
      id="contact"
      className="section-padding bg-obsidian-elevated relative overflow-hidden border-t border-gold/20"
    >
      <div className="container-max">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-gold mb-2">
              Book Free Consultation
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1C1917] mb-5">
              Let&apos;s Design Your{' '}
              <span className="text-gradient-gold italic">Dream Space</span>
            </h2>
            <p className="text-[#44403C] leading-relaxed mb-8 text-sm sm:text-base">
              Serving homeowners, independent house owners, and architects across Hyderabad and
              surrounding areas—backed by our wood manufacturing factory in Mysore and 13+ years
              of experience.
            </p>

            <div className="space-y-5">
              <a href="tel:7720076066" className="flex items-center gap-4 group">
                <div className="p-3 rounded-xl bg-gold/10 border border-gold/25 group-hover:bg-gold/20 transition-colors">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-[#78716C] text-xs uppercase tracking-wider">Click to Call</p>
                  <p className="text-[#1C1917] font-semibold group-hover:text-gold transition-colors">
                    +91 7720076066
                  </p>
                </div>
              </a>

              <a href="mailto:infosmrinteriors@gmail.com" className="flex items-center gap-4 group">
                <div className="p-3 rounded-xl bg-gold/10 border border-gold/25 group-hover:bg-gold/20 transition-colors">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-[#78716C] text-xs uppercase tracking-wider">Email</p>
                  <p className="text-[#1C1917] font-semibold group-hover:text-gold transition-colors">
                    infosmrinteriors@gmail.com
                  </p>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Hello SMR Modulars, I would like to book a free consultation in Hyderabad.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="p-3 rounded-xl bg-emerald-600/15 border border-emerald-600/30 group-hover:bg-emerald-600/25 transition-colors">
                  <MessageCircle className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <p className="text-[#78716C] text-xs uppercase tracking-wider">WhatsApp Direct</p>
                  <p className="text-[#1C1917] font-semibold group-hover:text-emerald-700 transition-colors">
                    Chat with SMR Design Team →
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gold/10 border border-gold/25">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-[#78716C] text-xs uppercase tracking-wider">Operations</p>
                  <p className="text-[#1C1917] font-semibold text-sm">
                    Mysore Wood Manufacturing Factory · Serving Hyderabad &amp; Surroundings
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Complete Lead Form */}
          <div className="lg:col-span-7 card-elevated p-6 sm:p-8">
            <h3 className="text-xl font-serif font-bold text-[#1C1917] mb-1">
              Project Enquiry &amp; Consultation Form
            </h3>
            <p className="text-xs text-[#78716C] mb-6">
              Attach your floor plan or site photographs for faster space planning &amp; callback.
            </p>

            {submittedSummary ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-emerald-950 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif font-semibold text-lg text-emerald-950">
                      Consultation Enquiry Saved Successfully!
                    </h4>
                    <p className="text-sm text-emerald-800 mt-1">
                      Thank you for reaching out to SMR Modulars. Our design team has received your
                      requirements and any uploaded files.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(submittedSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Confirm via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="px-4 py-2.5 rounded-lg border border-border text-sm font-medium text-[#1C1917] hover:bg-white cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Customer Name *"
                    aria-label="Customer Name"
                    className="h-11 rounded-lg border border-gold/30 bg-white px-3 text-sm text-[#1C1917]"
                  />
                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Phone Number *"
                    aria-label="Phone Number"
                    className="h-11 rounded-lg border border-gold/30 bg-white px-3 text-sm text-[#1C1917]"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    aria-label="Email Address"
                    className="h-11 rounded-lg border border-gold/30 bg-white px-3 text-sm text-[#1C1917]"
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City / Locality (e.g. Hyderabad)"
                    aria-label="City"
                    className="h-11 rounded-lg border border-gold/30 bg-white px-3 text-sm text-[#1C1917]"
                  />
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    aria-label="Property Type"
                    className="h-11 rounded-lg border border-gold/30 bg-white px-3 text-sm text-[#1C1917]"
                  >
                    <option>Apartment (2BHK)</option>
                    <option>Apartment (3BHK)</option>
                    <option>Apartment (4BHK+)</option>
                    <option>Independent House</option>
                    <option>Duplex Villa</option>
                    <option>Commercial / Architect Partner</option>
                  </select>
                  <input
                    type="text"
                    value={propertySize}
                    onChange={(e) => setPropertySize(e.target.value)}
                    placeholder="Size (e.g. 1650 sq.ft)"
                    aria-label="Property Size"
                    className="h-11 rounded-lg border border-gold/30 bg-white px-3 text-sm text-[#1C1917]"
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  <select
                    value={serviceInterest}
                    onChange={(e) => setServiceInterest(e.target.value)}
                    aria-label="Interior Requirements"
                    className="h-11 rounded-lg border border-gold/30 bg-white px-3 text-sm text-[#1C1917]"
                  >
                    <option>Complete Home Interiors</option>
                    <option>Modular Kitchen Design</option>
                    <option>Wardrobe Design</option>
                    <option>Living Room &amp; TV Unit Design</option>
                    <option>Bedroom Interiors</option>
                    <option>False Ceiling and POP Design</option>
                    <option>Custom Furniture</option>
                  </select>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    aria-label="Estimated Budget"
                    className="h-11 rounded-lg border border-gold/30 bg-white px-3 text-sm text-[#1C1917]"
                  >
                    <option>₹3L – ₹6L</option>
                    <option>₹6L – ₹10L</option>
                    <option>₹10L – ₹18L</option>
                    <option>₹18L – ₹30L</option>
                    <option>₹30L+</option>
                  </select>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-gold absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      aria-label="Preferred Consultation Date"
                      className="w-full h-11 rounded-lg border border-gold/30 bg-white pl-9 pr-3 text-sm text-[#1C1917]"
                    />
                  </div>
                </div>

                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share specific interior requirements, possession timeline, or site notes..."
                  aria-label="Interior Requirements Details"
                  className="w-full rounded-lg border border-gold/30 bg-white px-3 py-2.5 text-sm text-[#1C1917] resize-y"
                />

                {/* Optional File Uploads */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="flex items-center gap-2.5 rounded-xl border border-dashed border-gold/45 bg-[#FAF7F0] px-3.5 py-2.5 text-xs text-[#44403C] cursor-pointer hover:border-gold transition-colors">
                    <FileUp className="w-4 h-4 text-gold shrink-0" />
                    <span className="truncate">
                      {floorPlanFile ? floorPlanFile.name : 'Upload Floor Plan (PDF/JPG/PNG)'}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,image/jpeg,image/png,image/webp"
                      onChange={handleFileChange(setFloorPlanFile)}
                      className="sr-only"
                    />
                  </label>

                  <label className="flex items-center gap-2.5 rounded-xl border border-dashed border-gold/45 bg-[#FAF7F0] px-3.5 py-2.5 text-xs text-[#44403C] cursor-pointer hover:border-gold transition-colors">
                    <ImagePlus className="w-4 h-4 text-gold shrink-0" />
                    <span className="truncate">
                      {roomPhotoFile ? roomPhotoFile.name : 'Upload Room Photo (JPG/PNG)'}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileChange(setRoomPhotoFile)}
                      className="sr-only"
                    />
                  </label>
                </div>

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
                  <span>{submitting ? 'Submitting Consultation...' : 'Book Free Consultation'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
