import { useState } from 'react';
import { ArrowRight, Box, CheckCircle2, ChefHat, Layers, Lightbulb, Wrench } from 'lucide-react';

interface KitchenExperienceSectionProps {
  onLaunch3DKitchen: () => void;
  onRequestKitchenQuote: (label: string) => void;
}

interface KitchenLayoutOption {
  id: string;
  name: string;
  bestFor: string;
  dimensions: string;
  description: string;
  highlights: string[];
  image: string;
}

const KITCHEN_LAYOUTS: KitchenLayoutOption[] = [
  {
    id: 'l-shaped',
    name: 'L-Shaped Kitchen',
    bestFor: '2BHK & 3BHK Hyderabad apartments',
    dimensions: 'Open work triangle along two adjoining walls',
    description:
      'Maximizes corner efficiency while leaving floor area open for movement or a breakfast ledge.',
    highlights: [
      'Corner carousel / magic-corner hardware ready',
      'Clean separation of wet & hob zones',
      'Seamless loft cabinet continuation',
    ],
    image: '/images/smr/kitchen-1.jpg',
  },
  {
    id: 'u-shaped',
    name: 'U-Shaped Kitchen',
    bestFor: 'Spacious apartments & independent homes',
    dimensions: 'Three-wall continuous counter & tall unit zone',
    description:
      'Delivers generous wrap-around prep counters, deep drawers, and dedicated tall oven/pantry towers.',
    highlights: [
      'Maximum base & wall storage volume',
      'Dedicated built-in microwave & OTG tower',
      'Dual-cook ergonomic clearance',
    ],
    image: '/images/smr/kitchen-2.jpg',
  },
  {
    id: 'parallel',
    name: 'Parallel Kitchen',
    bestFor: 'Narrow galley spaces & utility-linked plans',
    dimensions: 'Two facing counter runs with central aisle',
    description:
      'Offers short pivoting reach between cooking, prep, and sink zones with uncluttered vertical pantry runs.',
    highlights: [
      'Zero blind corners—100% accessible drawers',
      'Easy balcony / utility door alignment',
      'High base-cabinet drawer density',
    ],
    image: '/images/details/kitchen-pantry.jpg',
  },
  {
    id: 'island',
    name: 'Island Kitchen',
    bestFor: 'Open-plan villas & large penthouses',
    dimensions: 'Perimeter cabinetry + central entertaining island',
    description:
      'Transforms the culinary zone into a social centrepiece with waterfall stone island seating and pendant lighting.',
    highlights: [
      'Central prep, serving, or bar seating counter',
      'Concealed waste & under-island deep storage',
      'Statement warm pendant & toe-kick lighting',
    ],
    image: '/images/details/kitchen-countertop.jpg',
  },
  {
    id: 'straight',
    name: 'Straight Kitchen',
    bestFor: 'Studio apartments & compact guest homes',
    dimensions: 'Single-wall linear modular configuration',
    description:
      'Keeps plumbing, electrical, and chimney ducting aligned cleanly along one streamlined wall.',
    highlights: [
      'Fastest site installation timeline',
      'Clean handleless profile shutters',
      'Full-height overhead storage up to ceiling',
    ],
    image: '/images/details/kitchen-drawers.jpg',
  },
];

const MATERIAL_SPECS = [
  {
    title: 'Carcass & Core Boards',
    icon: Layers,
    items: ['Moisture-resistant BWR & BWP grade plywood', 'HDHMR shutter core options', 'Mysore factory machine edge-banding'],
  },
  {
    title: 'Countertops & Backsplash',
    icon: ChefHat,
    items: ['Engineered Quartz & Nano White stone', 'Flamed Black Galaxy / honed granite', 'Large-format porcelain & glass splashbacks'],
  },
  {
    title: 'Storage & Hardware',
    icon: Wrench,
    items: ['Tandem soft-close box drawers', 'Cutlery trays, oil pull-outs & tall pantry units', 'Corner magic-carousels & hydraulic lift-ups'],
  },
  {
    title: 'Under-Cabinet Lighting',
    icon: Lightbulb,
    items: ['Recessed 3000K warm task LED profiles', 'Touch/motion sensor strip switching', 'Tinted fluted glass vitrine illumination'],
  },
];

export function KitchenExperienceSection({
  onLaunch3DKitchen,
  onRequestKitchenQuote,
}: KitchenExperienceSectionProps) {
  const [activeId, setActiveId] = useState<string>('l-shaped');
  const [selectedFinish, setSelectedFinish] = useState('Zero-Joint Acrylic');
  const [selectedCounter, setSelectedCounter] = useState('Calacatta Quartz');

  const activeLayout =
    KITCHEN_LAYOUTS.find((item) => item.id === activeId) ?? KITCHEN_LAYOUTS[0];

  return (
    <section
      id="kitchen-experience"
      className="section-padding bg-obsidian-elevated relative overflow-hidden border-t border-gold/20"
    >
      <div className="container-max">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-gold mb-2">
              Modular Kitchen Experience
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1C1917]">
              Five Kitchen Architectures.{' '}
              <span className="text-gradient-gold italic">Engineered to Cook.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onLaunch3DKitchen}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C1917] text-[#F0D08A] hover:bg-gold hover:text-[#1C1917] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Box className="w-4 h-4" />
            <span>Customize Kitchen in 3D</span>
          </button>
        </div>

        {/* Layout Selector Pills */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Modular Kitchen Layouts"
        >
          {KITCHEN_LAYOUTS.map((layout) => {
            const active = layout.id === activeLayout.id;
            return (
              <button
                key={layout.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(layout.id)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-[#F0D08A] border-gold shadow-soft'
                    : 'bg-white/85 text-[#44403C] border-gold/25 hover:border-gold'
                }`}
              >
                {layout.name}
              </button>
            );
          })}
        </div>

        {/* Active Layout Showcase */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-12">
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-gold/30 shadow-elevated min-h-[320px] sm:min-h-[420px]">
            <img
              src={activeLayout.image}
              alt={activeLayout.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-[#F0D08A] text-[11px] font-mono uppercase tracking-wider mb-2">
                  {activeLayout.bestFor}
                </span>
                <h3 className="text-2xl font-serif font-bold">{activeLayout.name}</h3>
                <p className="text-xs text-white/80 mt-1">{activeLayout.dimensions}</p>
              </div>
              <button
                type="button"
                onClick={onLaunch3DKitchen}
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/95 text-[#1C1917] hover:bg-gold hover:text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Open 3D Kitchen Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 card-elevated p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <p className="text-sm text-[#44403C] leading-relaxed">{activeLayout.description}</p>

              <div className="space-y-2">
                {activeLayout.highlights.map((pt) => (
                  <div key={pt} className="flex items-start gap-2.5 text-sm text-[#1C1917]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gold/20">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1">
                    Preferred Shutter Finish
                  </label>
                  <select
                    value={selectedFinish}
                    onChange={(e) => setSelectedFinish(e.target.value)}
                    aria-label="Preferred Shutter Finish"
                    className="w-full h-9 rounded-lg border border-gold/30 bg-white px-2.5 text-xs font-medium text-[#1C1917]"
                  >
                    <option>Zero-Joint Acrylic</option>
                    <option>Satin Matte PU</option>
                    <option>1mm Glossy Laminate</option>
                    <option>Fluted Glass + Aluminium</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1">
                    Countertop Surface
                  </label>
                  <select
                    value={selectedCounter}
                    onChange={(e) => setSelectedCounter(e.target.value)}
                    aria-label="Countertop Surface"
                    className="w-full h-9 rounded-lg border border-gold/30 bg-white px-2.5 text-xs font-medium text-[#1C1917]"
                  >
                    <option>Calacatta Quartz</option>
                    <option>Jet Black Galaxy Granite</option>
                    <option>Nano White Engineered Stone</option>
                    <option>Greige Terrazzo Quartz</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onRequestKitchenQuote(
                  `${activeLayout.name} • Finish: ${selectedFinish} • Countertop: ${selectedCounter}`
                )
              }
              className="btn-accent w-full py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase cursor-pointer"
            >
              LET&apos;S DESIGN YOUR DREAM KITCHEN.
            </button>
          </div>
        </div>

        {/* Material / Storage / Hardware / Lighting Specs */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MATERIAL_SPECS.map((spec) => {
            const Icon = spec.icon;
            return (
              <div key={spec.title} className="card-elevated p-5 space-y-3">
                <div className="inline-flex p-2.5 rounded-xl bg-gold/12 border border-gold/25">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <h3 className="text-base font-serif font-semibold text-[#1C1917]">
                  {spec.title}
                </h3>
                <ul className="space-y-1.5 text-xs text-[#57534E]">
                  {spec.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
