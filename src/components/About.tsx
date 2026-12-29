import { Award, CheckCircle2, Compass, Factory, ShieldCheck } from 'lucide-react';

const highlights = [
  'Certified & Registered Architect',
  '10 Years Written Assurance on Plywood',
  'Budget-Friendly Interiors, Zero Compromise',
  'Timely Delivery & After-Sales Support',
];

const pillars = [
  {
    icon: Factory,
    title: 'Own Plywood Unit in Mysore',
    description:
      'Manufacturing technology equal to Century—we are direct vendors supplying plywood to Austin & Century.',
  },
  {
    icon: Award,
    title: '15+ Years Interior Excellence',
    description:
      'Over fifteen years of trusted craftsmanship across 50+ completed projects with highly satisfied homeowners.',
  },
  {
    icon: ShieldCheck,
    title: '10 Years Written Plywood Assurance',
    description:
      'Written 10-year assurance on plywood plus 10-year warranty on stainless steel kitchen pull-out baskets.',
  },
  {
    icon: Compass,
    title: 'Certified & Registered Architect',
    description:
      'Space-planned by certified architects so every kitchen, wardrobe, study, and TV unit fits with precision.',
  },
];

const MARQUEE_ITEMS = [
  'Own Plywood Unit in Mysore',
  '15+ Years Excellence',
  '50+ Completed Projects Nationwide',
  '10 Years Written Plywood Assurance',
  '10 Years SS Basket Warranty',
  'Certified & Registered Architects',
  'Technology Equal to Century · Austin & Century Vendor',
];

export function About() {
  return (
    <section id="about" className="bg-obsidian-elevated relative overflow-hidden border-t border-gold/20">
      {/* Luxury Trust Ticker Ribbon */}
      <div className="border-b border-gold/25 bg-[#FAF7F0]/85 backdrop-blur-md py-3 overflow-hidden select-none">
        <div className="animate-marquee items-center gap-8 text-xs font-mono uppercase tracking-[0.2em] text-[#8C6115]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{text}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
            </span>
          ))}
        </div>
      </div>

      <div className="section-padding">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-gold mb-2">
                Craftsmanship &amp; Factory Heritage
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1C1917] mb-6">
                Transforming Spaces with{' '}
                <span className="text-gradient-gold italic">Passion &amp; Precision</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                At SMR Modulars, we bring 15+ years of interior design expertise backed by our own
                plywood manufacturing unit in Mysore—built with technology equal to Century, as
                vendors supplying plywood to leading brands like Austin &amp; Century.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Led by certified &amp; registered architects and skilled craftsmen, we deliver
                budget-friendly modular interiors without ever compromising on quality—backed by a
                10-year written assurance on plywood.
              </p>

              {/* Editorial Flagship Interior Card */}
              <div className="relative rounded-2xl overflow-hidden border border-gold/30 mb-8 group shadow-medium">
                <img
                  src="/images/smr/hero-interior.jpg"
                  alt="SMR Modulars Mysore Factory Bespoke Finish"
                  className="w-full h-44 sm:h-52 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06080C] via-[#06080C]/35 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                      Mysore Own Manufacturing Unit
                    </span>
                    <p className="text-white font-serif font-semibold text-base">
                      Zero Middlemen · Direct Factory Precision
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 backdrop-blur-md">
                    10-Yr Written Warranty
                  </span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {highlights.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                    <span className="text-foreground font-medium text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="card-elevated luxury-card-glow p-5 flex items-start gap-4"
                  >
                    <div className="p-3 rounded-xl bg-gold/10 border border-gold/25 shrink-0">
                      <Icon className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-serif font-semibold text-[#1C1917] mb-1">
                        {pillar.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
