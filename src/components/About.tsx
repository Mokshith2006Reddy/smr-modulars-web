import { Award, CheckCircle2, Compass, Factory, MapPin, ShieldCheck } from 'lucide-react';

const HIGHLIGHTS = [
  '13+ Years of Interior Craftsmanship',
  '37+ Completed Residential Projects',
  'Own Wood Manufacturing Factory in Mysore',
  'Serving Hyderabad & Surrounding Areas',
];

const PILLARS = [
  {
    icon: Factory,
    title: 'Mysore Wood Manufacturing Factory',
    description:
      'Every kitchen cabinet, wardrobe carcase, and modular panel is machine-cut and edge-banded at our dedicated Mysore manufacturing facility.',
  },
  {
    icon: Award,
    title: '13+ Years & 37+ Completed Projects',
    description:
      'More than a decade of residential interior execution across apartments, independent houses, and villas.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest Materials & Factory QA',
    description:
      'Transparent plywood grading (MR, BWR, BWP Gurjan), hardware specifications, and clean site finishing.',
  },
  {
    icon: MapPin,
    title: 'Hyderabad & Surrounding Areas',
    description:
      'Dedicated consultation, site measurement, and installation teams serving homeowners across Hyderabad.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Design & 3D Visualization',
    desc: 'Requirement mapping, space planning, 3D room walkthroughs, and approved finish selection.',
  },
  {
    step: '02',
    title: 'Mysore Factory Manufacturing',
    desc: 'Automated panel cutting, pressing, and seamless PUR/EVA edge-banding under strict factory tolerances.',
  },
  {
    step: '03',
    title: 'Quality Verification',
    desc: 'Moisture-grade check, hardware fitment verification, and protective flat-pack dispatch to site.',
  },
  {
    step: '04',
    title: 'Clean Site Installation',
    desc: 'Trained modular installers assemble kitchens, wardrobes, and TV walls cleanly for key handover.',
  },
];

const MARQUEE_ITEMS = [
  'Own Wood Manufacturing Factory in Mysore',
  '13+ Years Experience',
  '37+ Completed Projects',
  'Serving Hyderabad & Surrounding Areas',
  'Custom-Designed Modular Interiors',
  'Complete Residential Interior Solutions',
];

export function About() {
  return (
    <section id="about-us" className="bg-obsidian-elevated relative overflow-hidden border-t border-gold/20">
      {/* Heritage Ribbon */}
      <div className="border-b border-gold/25 bg-[#FAF7F0]/85 backdrop-blur-md py-3 overflow-hidden select-none">
        <div className="animate-marquee items-center gap-8 text-xs font-mono uppercase tracking-[0.2em] text-[#8C6115]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{text}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </span>
          ))}
        </div>
      </div>

      <div className="section-padding">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-14">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-gold mb-2">
                About SMR Modulars
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1C1917] mb-6">
                Precision Craftsmanship from{' '}
                <span className="text-gradient-gold italic">Mysore Factory to Your Home</span>
              </h2>
              <p className="text-[#44403C] leading-relaxed mb-5">
                With over 13 years of interior designing and modular furniture experience and 37+
                completed projects, SMR Modulars delivers custom residential interiors tailored for
                independent houses, villas, and modern apartments across Hyderabad and surrounding
                areas.
              </p>
              <p className="text-[#44403C] leading-relaxed mb-7">
                Because we manufacture modular joinery directly at our own wood manufacturing
                factory in Mysore, homeowners benefit from consistent factory edge quality, honest
                material specifications, and dependable site execution.
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                {HIGHLIGHTS.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-[#1C1917]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="card-elevated p-5 space-y-2.5">
                    <div className="inline-flex p-2.5 rounded-xl bg-gold/12 border border-gold/25">
                      <Icon className="w-5 h-5 text-gold" />
                    </div>
                    <h3 className="text-base font-serif font-semibold text-[#1C1917]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#57534E] leading-relaxed">{pillar.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Design -> Manufacturing -> Installation Workflow */}
          <div className="card-elevated p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                  How We Deliver
                </p>
                <h3 className="text-2xl font-serif font-bold text-[#1C1917]">
                  Design → Mysore Manufacturing → Installation
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#57534E]">
                <Compass className="w-4 h-4 text-gold" />
                Single-Point Accountability
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl bg-[#FAF7F0] border border-gold/20 p-5 space-y-2"
                >
                  <span className="font-mono text-xs font-bold text-gold">{item.step}</span>
                  <h4 className="text-base font-serif font-semibold text-[#1C1917]">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#57534E] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
