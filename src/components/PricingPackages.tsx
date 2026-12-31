import { useMemo, useState } from 'react';
import { Calculator, Check, MessageCircle, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/supabase';

interface PricingPackagesProps {
  onRequestQuote: (packageLabel: string) => void;
}

interface PackageTier {
  slno: string;
  name: string;
  subtitle: string;
  badge?: string;
  wardrobeRateLabel: string;
  wardrobeRateNumeric: number;
  wardrobeOptions?: { label: string; rate: number }[];
  particulars: string[];
}

const PACKAGE_TIERS: PackageTier[] = [
  {
    slno: '01',
    name: 'MR Grade Essential',
    subtitle: 'Budget-friendly modular home interiors',
    wardrobeRateLabel: '₹1,100 / sq.ft',
    wardrobeRateNumeric: 1100,
    particulars: [
      'TV Cabinet, Bedroom Wardrobe & Study Unit — 19 mm MR Grade Plywood',
      'Kitchen Carcass — BWR Plywood',
      'Thali Baskets (Cutlery, Plain, Partition Baskets)',
      '1 mm Glossy Mica Laminates for Kitchen',
      '1 mm Color Laminate (Outside) & 0.8 mm Laminates (Inside) for Wardrobe',
      'Soft-Close Box Hinges & Drawer Channels',
    ],
  },
  {
    slno: '02',
    name: 'BWR Gurjan Plus',
    subtitle: 'Moisture-resistant BWR plywood & 10-yr warranty baskets',
    badge: 'Most Popular',
    wardrobeRateLabel: '₹1,250 / sq.ft',
    wardrobeRateNumeric: 1250,
    particulars: [
      'TV Cabinet, Bedroom Wardrobe & Study Unit — BWR Grade Plywood',
      'Kitchen Carcass — BWR Gurjan Plywood',
      '0.8 mm Fabric Laminates (Inside) & 1 mm Color Mica Laminate (Outside)',
      'Thali Baskets with 10 Years Warranty (Perforated Cutlery, Cup & Saucer, Plate Pullout)',
      'Glossy Mica Laminates for Kitchen',
      'Soft-Close Box Hinges & Soft-Close Drawer Channels',
    ],
  },
  {
    slno: '03',
    name: 'Pure Gurjan BWP Signature',
    subtitle: 'Boiling-water-proof Pure Gurjan & Pure Neem Gurjan Ply',
    badge: 'Premium Grade',
    wardrobeRateLabel: '₹1,350 – ₹1,450 / sq.ft',
    wardrobeRateNumeric: 1350,
    wardrobeOptions: [
      { label: 'BWP Gurjan Ply (₹1,350 / sq.ft)', rate: 1350 },
      { label: 'BWP with Pure Neem Gurjan Ply (₹1,450 / sq.ft)', rate: 1450 },
    ],
    particulars: [
      'TV Cabinet — BWP Grade Plywood',
      'Kitchen with Pure Gurjan Plywood (BWP Grade)',
      '0.8 mm Fabric Mica Laminate & Glossy Mica Laminates for Kitchen',
      '10 Years Warranty Baskets (Perforated Cutlery, Cup & Saucer, Plate, Partition, Triple Pullout)',
      'Tandem Basket System for Heavy Storage',
      '10 Years Written Assurance on Plywood',
    ],
  },
];

const KITCHEN_FINISHES = [
  { label: 'Wired Baskets + Glossy Laminates', rate: 1350 },
  { label: 'Acrylic Laminates', rate: 1550 },
  { label: 'Tandem Baskets + Acrylic Laminate', rate: 1700 },
];

export function PricingPackages({ onRequestQuote }: PricingPackagesProps) {
  const [selectedSlno, setSelectedSlno] = useState('02');
  const [signatureWardrobeRate, setSignatureWardrobeRate] = useState(1350);
  const [kitchenRate, setKitchenRate] = useState(1550);
  const [wardrobeSqft, setWardrobeSqft] = useState(120);
  const [kitchenSqft, setKitchenSqft] = useState(80);

  const selectedPackage =
    PACKAGE_TIERS.find((p) => p.slno === selectedSlno) ?? PACKAGE_TIERS[1];

  const activeWardrobeRate =
    selectedPackage.slno === '03'
      ? signatureWardrobeRate
      : selectedPackage.wardrobeRateNumeric;

  const estimateTotal = useMemo(() => {
    const wSq = Math.max(0, Number(wardrobeSqft) || 0);
    const kSq = Math.max(0, Number(kitchenSqft) || 0);
    return wSq * activeWardrobeRate + kSq * kitchenRate;
  }, [wardrobeSqft, kitchenSqft, activeWardrobeRate, kitchenRate]);

  const activeKitchenOption =
    KITCHEN_FINISHES.find((k) => k.rate === kitchenRate) ?? KITCHEN_FINISHES[1];

  const estimatorSummary = `Hello SMR Modulars! I'd like a quotation for Package ${selectedPackage.slno} (${selectedPackage.name}): Wardrobe/TV/Study ${wardrobeSqft} sq.ft @ ₹${activeWardrobeRate}/sq.ft + Kitchen ${kitchenSqft} sq.ft (${activeKitchenOption.label} @ ₹${kitchenRate}/sq.ft). Estimated total: ₹${estimateTotal.toLocaleString('en-IN')}.`;

  return (
    <section id="pricing" className="section-padding bg-obsidian-ambient relative overflow-hidden border-t border-gold/20">
      <div className="container-max">
        <div className="text-center mb-12">
          <p className="text-gold font-medium mb-2">Indicative Rate Guide</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Home Interior Packages &amp; Preliminary Estimator
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Indicative planning tiers from our Mysore wood manufacturing factory—serving
            Hyderabad and surrounding areas. Final formal quotations follow site measurement and
            material confirmation.
          </p>
        </div>

        {/* 3 Official Package Tiers */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {PACKAGE_TIERS.map((tier) => {
            const isPopular = tier.slno === '02';

            return (
              <div
                key={tier.slno}
                className={`card-elevated luxury-card-glow p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden ${
                  isPopular
                    ? 'border-2 border-gold shadow-[0_0_50px_rgba(212,168,83,0.16)] lg:-translate-y-1.5'
                    : ''
                }`}
              >
                {isPopular && (
                  <div className="gold-hairline absolute top-0 inset-x-0" />
                )}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-gold">
                      Package {tier.slno}
                    </span>
                    {tier.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gold text-accent-foreground">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-foreground">{tier.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 mb-5">{tier.subtitle}</p>

                  {/* Rates Box */}
                  <div className="rounded-xl bg-[#FAF7F0]/80 p-4 mb-5 space-y-3 border border-gold/20 backdrop-blur-sm">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                        Wardrobe / TV Unit / Study
                      </p>
                      <p className="text-xl font-serif font-bold text-primary mt-0.5">
                        {tier.wardrobeRateLabel}
                      </p>
                      {tier.slno === '03' && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          ₹1,350 BWP Gurjan Ply • ₹1,450 Pure Neem Included Gurjan Ply
                        </p>
                      )}
                    </div>

                    <div className="pt-2.5 border-t border-border">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium mb-1.5">
                        Modular Kitchen (Per Sq.Ft)
                      </p>
                      <div className="space-y-1 text-xs text-foreground">
                        <div className="flex justify-between">
                          <span>Wired Baskets + Glossy Laminates</span>
                          <span className="font-semibold text-primary">₹1,350 / sq.ft</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Acrylic Laminates</span>
                          <span className="font-semibold text-primary">₹1,550 / sq.ft</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tandem Baskets + Acrylic Laminate</span>
                          <span className="font-semibold text-primary">₹1,700 / sq.ft</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Particulars */}
                  <p className="text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2.5">
                    Particulars of Work
                  </p>
                  <ul className="space-y-2 mb-6">
                    {tier.particulars.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-border">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello SMR Modulars! I'm interested in Package ${tier.slno} (${tier.name} - ${tier.wardrobeRateLabel}). Please share a detailed quotation.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-4 text-sm font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Package {tier.slno}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onRequestQuote(`Package ${tier.slno}: ${tier.name}`)}
                    className="w-full btn-accent py-2.5 px-4 text-sm cursor-pointer"
                  >
                    Get Quotation for Package {tier.slno}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Sq.Ft Quotation Calculator */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-gold/25">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-gold/15">
                <Calculator className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-foreground">
                  Indicative Sq.Ft Cost Estimator
                </h3>
                <p className="text-xs text-muted-foreground">
                  Preliminary estimate only—not a binding final quotation
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-primary bg-background px-3 py-1.5 rounded-full border border-border">
              <ShieldCheck className="w-4 h-4 text-gold" />
              <span>Mysore Wood Factory Direct</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">
                Plywood Grade Package
              </label>
              <select
                value={selectedSlno}
                onChange={(e) => setSelectedSlno(e.target.value)}
                aria-label="Plywood Grade Package"
                className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm"
              >
                {PACKAGE_TIERS.map((t) => (
                  <option key={t.slno} value={t.slno}>
                    Package {t.slno} — {t.name}
                  </option>
                ))}
              </select>

              {selectedSlno === '03' && (
                <select
                  value={signatureWardrobeRate}
                  onChange={(e) => setSignatureWardrobeRate(Number(e.target.value))}
                  aria-label="BWP Plywood Sub-grade"
                  className="w-full h-9 mt-2 rounded-md border border-border bg-background px-3 text-xs"
                >
                  <option value={1350}>BWP Gurjan Ply (₹1,350/sq.ft)</option>
                  <option value={1450}>BWP Pure Neem Gurjan Ply (₹1,450/sq.ft)</option>
                </select>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">
                Wardrobe / TV / Study (sq.ft)
              </label>
              <input
                type="number"
                min={0}
                value={wardrobeSqft}
                onChange={(e) => setWardrobeSqft(Number(e.target.value))}
                aria-label="Wardrobe, TV Unit, and Study area in square feet"
                className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm"
              />
              <p className="text-xs text-muted-foreground mt-1">
                @ ₹{activeWardrobeRate.toLocaleString('en-IN')} / sq.ft
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">
                Modular Kitchen Finish
              </label>
              <select
                value={kitchenRate}
                onChange={(e) => setKitchenRate(Number(e.target.value))}
                aria-label="Modular Kitchen Finish"
                className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm"
              >
                {KITCHEN_FINISHES.map((k) => (
                  <option key={k.rate} value={k.rate}>
                    {k.label} (₹{k.rate}/sq.ft)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">
                Kitchen Area (sq.ft)
              </label>
              <input
                type="number"
                min={0}
                value={kitchenSqft}
                onChange={(e) => setKitchenSqft(Number(e.target.value))}
                aria-label="Kitchen area in square feet"
                className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm"
              />
              <p className="text-xs text-muted-foreground mt-1">
                @ ₹{kitchenRate.toLocaleString('en-IN')} / sq.ft
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-border">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                Estimated Package Total
              </p>
              <p className="text-2xl sm:text-3xl font-serif font-bold text-primary">
                ₹{estimateTotal.toLocaleString('en-IN')}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(estimatorSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 text-sm font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Estimate on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  onRequestQuote(
                    `Package ${selectedPackage.slno} (${selectedPackage.name}) — Est. ₹${estimateTotal.toLocaleString('en-IN')}`
                  )
                }
                className="btn-accent py-2.5 px-5 text-sm cursor-pointer"
              >
                Lock Factory Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
