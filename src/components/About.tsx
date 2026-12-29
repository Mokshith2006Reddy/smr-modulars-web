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

export function About() {
  return (
    <section id="about" className="section-padding bg-obsidian-elevated relative overflow-hidden">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold font-medium mb-2">About Us</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Transforming Spaces with Passion &amp; Precision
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
                  className="card-elevated p-5 flex items-start gap-4 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="p-3 rounded-lg bg-gold/10 shrink-0">
                    <Icon className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-serif font-semibold text-foreground mb-1">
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
    </section>
  );
}
