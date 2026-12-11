import { Award, CheckCircle2, Factory, Users } from 'lucide-react';

const highlights = [
  'Custom Modular Solutions',
  'Premium Quality Materials',
  'Timely Project Delivery',
  'After-Sales Support',
];

const pillars = [
  {
    icon: Factory,
    title: 'Own Wood Factory',
    description: 'Complete control over quality with our in-house manufacturing facility',
  },
  {
    icon: Award,
    title: '13+ Years Excellence',
    description: 'Over a decade of trusted expertise in interior design',
  },
  {
    icon: Users,
    title: '50+ Projects Nationwide',
    description: 'Successfully transformed spaces across the country',
  },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-secondary">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold font-medium mb-2">About Us</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Transforming Spaces with Passion &amp; Precision
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              At SMR Modulars, we believe that every space tells a story. With our own wood factory
              and 13+ years of dedicated experience, we bring unmatched quality and craftsmanship to
              every project. Our team of skilled designers and craftsmen work together to create
              interiors that are both functional and aesthetically pleasing.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Having completed 50+ projects nationwide, we understand the unique needs of each
              client and deliver customized solutions that exceed expectations. From concept to
              completion, we ensure excellence at every step.
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="card-elevated p-6 flex items-start gap-4 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="p-3 rounded-lg bg-gold/10 shrink-0">
                    <Icon className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-serif font-semibold text-foreground mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{pillar.description}</p>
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
