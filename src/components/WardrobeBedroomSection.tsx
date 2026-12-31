import { useState } from 'react';
import { BedDouble, Box, Check, DoorClosed, Sparkles } from 'lucide-react';

interface WardrobeBedroomSectionProps {
  onLaunch3DWardrobe: () => void;
  onLaunch3DBedroom: () => void;
  onRequestQuote: (label: string) => void;
}

const WARDROBE_COLLECTIONS = [
  {
    id: 'sliding',
    title: 'Sliding Wardrobes',
    subtitle: 'Ideal for compact master bedrooms & smooth floor-to-ceiling spans',
    image: '/images/details/wardrobe-shutter.jpg',
    specs: [
      'Silent top-hung aluminium track rollers',
      'Synchronized centre-profile or Lacquered glass panels',
      'Internal pull-out trouser racks & velvet jewellery trays',
    ],
  },
  {
    id: 'hinged',
    title: 'Hinged Wardrobes',
    subtitle: 'Full 110°–165° visibility across every compartment & loft',
    image: '/images/smr/wardrobe-1.jpg',
    specs: [
      'Soft-close European box hinges & full-height handles',
      'Zero dead space between shutter panels',
      'Seamless dressing mirror & pull-out study add-ons',
    ],
  },
  {
    id: 'walkin',
    title: 'Walk-In Wardrobes',
    subtitle: 'Boutique dressing suites with tinted glass & sensor illumination',
    image: '/images/details/wardrobe-interior.jpg',
    specs: [
      'Open boutique shelving + glass-top accessory islands',
      'Motion-activated warm LED strip lighting inside niches',
      'Bespoke linen, saree, footwear & handbag zoning',
    ],
  },
  {
    id: 'bedroom-suite',
    title: 'Luxury Bedroom Furniture & Storage',
    subtitle: 'Harmonized headboards, hydraulic storage beds, TV walls & study desks',
    image: '/images/smr/bedroom-1.jpg',
    specs: [
      'Acoustic upholstered or fluted wood headboard walls',
      'Floating bedside pedestals & concealed charging channels',
      'Custom study desks integrated directly with wardrobe runs',
    ],
  },
];

const FINISH_PRESETS = [
  { name: 'Walnut & Champagne Glass', swatch: '#5A3A28' },
  { name: 'Cashmere Silk Matte', swatch: '#C9BBAE' },
  { name: 'Sage Grey Velvet', swatch: '#6A786A' },
  { name: 'Ebony Smoke Veneer', swatch: '#2D2824' },
];

export function WardrobeBedroomSection({
  onLaunch3DWardrobe,
  onLaunch3DBedroom,
  onRequestQuote,
}: WardrobeBedroomSectionProps) {
  const [activeCardId, setActiveCardId] = useState('sliding');
  const [selectedFinish, setSelectedFinish] = useState(FINISH_PRESETS[0].name);

  const activeCollection =
    WARDROBE_COLLECTIONS.find((item) => item.id === activeCardId) ?? WARDROBE_COLLECTIONS[0];

  return (
    <section
      id="wardrobe-bedroom"
      className="section-padding bg-obsidian-ambient relative overflow-hidden border-t border-gold/20"
    >
      <div className="container-max">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-gold mb-2">
              Wardrobe &amp; Bedroom Experience
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1C1917]">
              Tailored Wardrobes &amp;{' '}
              <span className="text-gradient-gold italic">Serene Bedrooms</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onLaunch3DWardrobe}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1C1917] text-[#F0D08A] hover:bg-gold hover:text-[#1C1917] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Box className="w-3.5 h-3.5" />
              <span>Customize Wardrobe in 3D</span>
            </button>
            <button
              type="button"
              onClick={onLaunch3DBedroom}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-gold/35 bg-white/85 text-[#1C1917] hover:border-gold text-xs font-semibold transition-colors cursor-pointer"
            >
              <BedDouble className="w-3.5 h-3.5 text-gold" />
              <span>Explore Master Bedroom 3D</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Type Selector List */}
          <div className="lg:col-span-5 space-y-3">
            {WARDROBE_COLLECTIONS.map((item) => {
              const active = item.id === activeCollection.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveCardId(item.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-white border-gold shadow-elevated'
                      : 'bg-white/65 border-gold/20 hover:border-gold/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <DoorClosed className="w-4 h-4 text-gold" />
                      <h3 className="text-lg font-serif font-semibold text-[#1C1917]">
                        {item.title}
                      </h3>
                    </div>
                    {active && (
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold/15 text-[#9A6B16]">
                        Selected
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#57534E] mt-1.5">{item.subtitle}</p>
                </button>
              );
            })}

            {/* Finish Swatch Strip */}
            <div className="card-elevated p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C] mb-3">
                Explore Signature Finishes
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {FINISH_PRESETS.map((preset) => {
                  const chosen = selectedFinish === preset.name;
                  return (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => setSelectedFinish(preset.name)}
                      className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                        chosen ? 'border-gold bg-gold/10' : 'border-gold/20 bg-white/75'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: preset.swatch }}
                      />
                      <span className="text-xs font-medium text-[#1C1917] leading-tight">
                        {preset.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Detail Visual & Specs */}
          <div className="lg:col-span-7 card-elevated overflow-hidden">
            <div className="relative h-72 sm:h-96 overflow-hidden">
              <img
                src={activeCollection.image}
                alt={activeCollection.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 text-white flex flex-wrap items-end justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#F0D08A]">
                    <Sparkles className="w-3 h-3" />
                    Mysore Factory Custom Joinery
                  </span>
                  <h3 className="text-2xl font-serif font-bold">{activeCollection.title}</h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-xs">
                  Finish: {selectedFinish}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <div className="grid sm:grid-cols-3 gap-3">
                {activeCollection.specs.map((spec) => (
                  <div
                    key={spec}
                    className="rounded-xl bg-[#FAF7F0] border border-gold/20 p-3.5 text-xs text-[#1C1917] flex items-start gap-2"
                  >
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gold/15">
                <p className="text-xs text-[#57534E]">
                  Available with custom internals, lofts &amp; dressing mirrors across Hyderabad.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote(`${activeCollection.title} (${selectedFinish})`)
                  }
                  className="btn-accent px-5 py-2.5 text-xs sm:text-sm cursor-pointer"
                >
                  Request Wardrobe &amp; Bedroom Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
