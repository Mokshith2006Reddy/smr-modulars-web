import { useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, Compass, Home, Layers, MapPin, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Project } from '../types/database';

interface DreamHomeStudioProps {
  projects: Project[];
  onOpenProject: (project: Project) => void;
  onBookWithPlan: (summary: string) => void;
}

const PROPERTY_TYPES = ['Apartment', 'Independent House', 'Duplex Villa', 'Penthouse'];
const BEDROOM_OPTIONS = ['1 BHK', '2 BHK', '3 BHK', '4 BHK+'];
const STYLE_OPTIONS = [
  'Modern',
  'Contemporary',
  'Minimalist',
  'Luxury',
  'Scandinavian',
  'Traditional',
  'Modern Indian',
];
const MATERIAL_OPTIONS = [
  'BWP Pure Gurjan Plywood',
  'BWR Moisture-Resistant Plywood',
  'Zero-Joint Acrylic & Fluted Wood',
  'Veneer, Brass & Natural Stone',
];
const BUDGET_BANDS = [
  '₹5L – ₹8L',
  '₹8L – ₹12L',
  '₹12L – ₹18L',
  '₹18L – ₹30L',
  '₹30L+',
];

export function DreamHomeStudio({
  projects,
  onOpenProject,
  onBookWithPlan,
}: DreamHomeStudioProps) {
  const [propertyType, setPropertyType] = useState('Apartment');
  const [bedrooms, setBedrooms] = useState('3 BHK');
  const [sqft, setSqft] = useState('1650');
  const [style, setStyle] = useState('Modern Indian');
  const [material, setMaterial] = useState('BWP Pure Gurjan Plywood');
  const [budget, setBudget] = useState('₹12L – ₹18L');
  const [location, setLocation] = useState('Hyderabad');
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [planGenerated, setPlanGenerated] = useState(false);

  const recommendedProjects = useMemo(() => {
    const matched = projects.filter((p) => {
      if (style === 'Luxury' || bedrooms === '4 BHK+') {
        return p.category === 'Complete Home Interiors' || p.category === 'Living Rooms';
      }
      if (style === 'Minimalist' || style === 'Scandinavian') {
        return p.category === 'Kitchens' || p.category === 'Wardrobes';
      }
      return true;
    });
    return matched.slice(0, 3);
  }, [projects, style, bedrooms]);

  const handleGenerateInspiration = () => {
    setPlanGenerated(true);
  };

  const handleSubmitConsultation = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (customerName.trim().length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (phoneNumber.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const summary = `Dream Home Studio Brief: ${bedrooms} ${propertyType} (~${sqft} sq.ft) in ${location}. Style: ${style}. Material: ${material}. Est. Budget: ${budget}.`;
      const { error } = await supabase.from('enquiries').insert({
        customer_name: customerName.trim(),
        phone_number: phoneNumber.trim(),
        city: location.trim() || 'Hyderabad',
        property_type: `${bedrooms} ${propertyType}`,
        property_size: `${sqft} sq.ft`,
        budget,
        service_interest: `${style} Home Interiors`,
        message: summary,
        source: 'dream_home_studio',
      });
      if (error) throw error;
      setSubmitted(true);
    } catch (err) {
      console.error('Dream Home Studio submission error:', err);
      setErrorMsg('Could not save your consultation brief right now. Please try again or use WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="dream-studio"
      className="section-padding bg-obsidian-elevated relative overflow-hidden border-t border-gold/20"
    >
      <div className="container-max">
        <div className="text-center mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-gold mb-2">
            Dream Home Design Studio
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1C1917] mb-3">
            Configure Your Space.{' '}
            <span className="text-gradient-gold italic">See Tailored Inspiration.</span>
          </h2>
          <p className="text-[#57534E] max-w-2xl mx-auto text-sm sm:text-base">
            Share your floor plan details, preferred style, and budget to preview matching completed
            interiors from SMR Modulars and request a consultation in Hyderabad.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Configurator Form */}
          <div className="lg:col-span-6 card-elevated p-6 sm:p-7 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-1.5">
                  Property Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {PROPERTY_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setPropertyType(type)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        propertyType === type
                          ? 'bg-[#1C1917] text-[#F0D08A] border-gold'
                          : 'bg-white text-[#44403C] border-gold/25 hover:border-gold'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-1.5">
                  Bedrooms &amp; Approx Size (sq.ft)
                </label>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  {BEDROOM_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setBedrooms(opt)}
                      className={`px-2.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        bedrooms === opt
                          ? 'bg-[#1C1917] text-[#F0D08A] border-gold'
                          : 'bg-white text-[#44403C] border-gold/25 hover:border-gold'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min={400}
                  max={15000}
                  value={sqft}
                  onChange={(e) => setSqft(e.target.value)}
                  placeholder="Approx Sq.Ft"
                  aria-label="Approximate Property Size in sq.ft"
                  className="w-full h-9 rounded-lg border border-gold/30 bg-white px-3 text-xs text-[#1C1917]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-1.5">
                Preferred Interior Style
              </label>
              <div className="flex flex-wrap gap-2">
                {STYLE_OPTIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setStyle(item)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      style === item
                        ? 'bg-gold text-white border-gold'
                        : 'bg-white text-[#44403C] border-gold/25 hover:border-gold'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-1">
                  Preferred Material
                </label>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  aria-label="Preferred Material"
                  className="w-full h-10 rounded-lg border border-gold/30 bg-white px-2.5 text-xs text-[#1C1917]"
                >
                  {MATERIAL_OPTIONS.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-1">
                  Estimated Budget
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  aria-label="Estimated Budget"
                  className="w-full h-10 rounded-lg border border-gold/30 bg-white px-2.5 text-xs text-[#1C1917]"
                >
                  {BUDGET_BANDS.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-1">
                  Location / Area
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Gachibowli, Hyderabad"
                  aria-label="Property Location"
                  className="w-full h-10 rounded-lg border border-gold/30 bg-white px-3 text-xs text-[#1C1917]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleGenerateInspiration}
                className="btn-accent flex-1 py-3 text-xs sm:text-sm cursor-pointer"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                <span>Curate Matching Concepts</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onBookWithPlan(
                    `${bedrooms} ${propertyType} (~${sqft} sq.ft) in ${location} — ${style}, ${material}, Budget ${budget}`
                  )
                }
                className="px-4 py-3 rounded-lg border border-gold/35 bg-white text-xs sm:text-sm font-semibold text-[#1C1917] hover:bg-gold/10 transition-colors cursor-pointer"
              >
                Upload Floor Plan
              </button>
            </div>
          </div>

          {/* Matching Inspiration & Consultation Submission */}
          <div className="lg:col-span-6 space-y-5">
            <div className="card-elevated p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-gold">
                    <Compass className="w-3.5 h-3.5" />
                    {planGenerated ? 'Your Curated Brief' : 'Recommended Match Preview'}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-[#1C1917]">
                    {bedrooms} {propertyType} · {style} Direction
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold/12 text-[#8C6115] text-xs font-medium">
                  <MapPin className="w-3 h-3" />
                  {location || 'Hyderabad'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs mb-4">
                <div className="rounded-lg bg-[#FAF7F0] border border-gold/20 p-2.5">
                  <span className="text-[#78716C] block">Approx Area</span>
                  <span className="font-semibold text-[#1C1917]">{sqft || '—'} sq.ft</span>
                </div>
                <div className="rounded-lg bg-[#FAF7F0] border border-gold/20 p-2.5">
                  <span className="text-[#78716C] block">Material Focus</span>
                  <span className="font-semibold text-[#1C1917] line-clamp-1">{material}</span>
                </div>
                <div className="rounded-lg bg-[#FAF7F0] border border-gold/20 p-2.5">
                  <span className="text-[#78716C] block">Target Budget</span>
                  <span className="font-semibold text-[#1C1917]">{budget}</span>
                </div>
              </div>

              {/* Matching Completed SMR Reference Cards */}
              <div className="grid sm:grid-cols-3 gap-3 mb-4">
                {recommendedProjects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => onOpenProject(proj)}
                    className="group text-left rounded-xl overflow-hidden border border-gold/25 bg-white hover:border-gold transition-all cursor-pointer"
                  >
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img
                        src={proj.cover_image}
                        alt={proj.project_name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-2.5">
                      <p className="text-[11px] font-semibold text-[#1C1917] line-clamp-1">
                        {proj.project_name}
                      </p>
                      <p className="text-[10px] text-[#78716C]">{proj.category}</p>
                    </div>
                  </button>
                ))}
              </div>

              <p className="text-[11px] text-[#78716C] bg-[#FAF7F0] border border-gold/20 rounded-lg px-3 py-2">
                Note: Studio selections and indicative budgets are preliminary planning guides only
                and do not constitute a confirmed quotation. Final pricing is issued after site
                measurement and material sign-off.
              </p>
            </div>

            {/* Direct Brief Submission */}
            <div className="card-elevated p-6">
              {submitted ? (
                <div className="flex items-start gap-3 text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-serif font-semibold">
                      Design Studio Brief Submitted!
                    </p>
                    <p className="text-xs text-emerald-800 mt-1">
                      Thank you, {customerName}. Our design team will review your {bedrooms}{' '}
                      {style} preferences and reach out shortly.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitConsultation} className="space-y-3" noValidate>
                  <div className="flex items-center gap-2 text-sm font-serif font-semibold text-[#1C1917]">
                    <Home className="w-4 h-4 text-gold" />
                    <span>Submit This Brief for a Free Consultation</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your Full Name *"
                      aria-label="Your Full Name"
                      className="h-10 rounded-lg border border-gold/30 bg-white px-3 text-xs text-[#1C1917]"
                    />
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="Mobile / WhatsApp Number *"
                      aria-label="Mobile or WhatsApp Number"
                      className="h-10 rounded-lg border border-gold/30 bg-white px-3 text-xs text-[#1C1917]"
                    />
                  </div>
                  {errorMsg && <p className="text-xs text-red-700">{errorMsg}</p>}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 rounded-lg bg-[#1C1917] text-[#F0D08A] hover:bg-gold hover:text-[#1C1917] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Layers className="w-3.5 h-3.5 inline mr-1.5" />
                    {submitting ? 'Saving Brief...' : 'Submit Requirements to SMR Modulars'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
