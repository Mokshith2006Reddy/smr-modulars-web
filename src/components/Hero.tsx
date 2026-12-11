import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenAdvisor: () => void;
}

export function Hero({ onOpenAdvisor }: HeroProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/smr/hero-interior.jpg"
          alt="Luxury Interior Design by SMR Modulars"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, hsl(25 50% 14% / 0.94) 0%, hsl(25 45% 18% / 0.82) 52%, hsl(25 35% 15% / 0.45) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 container-max section-padding w-full">
        <div className="max-w-2xl">
          <p className="text-gold font-medium tracking-wide mb-3">Welcome to SMR Modulars</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-cream leading-tight mb-6">
            Crafting Spaces That <span className="text-gradient-gold">Inspire</span>
          </h1>
          <p className="text-cream/85 text-lg md:text-xl leading-relaxed mb-8">
            Backed by our own plywood manufacturing unit in Mysore, certified &amp; registered
            architects, and 15+ years of interior excellence. Budget-friendly luxury with a
            10-year written assurance on plywood.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="btn-accent inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center justify-center gap-2 rounded-md px-8 py-3 font-medium border border-cream/40 bg-wood-dark/50 backdrop-blur-sm text-cream hover:bg-cream/15 transition-colors duration-300 cursor-pointer"
            >
              Contact Us
            </button>

            <button
              type="button"
              onClick={onOpenAdvisor}
              className="inline-flex items-center gap-2 text-sm font-medium text-gold-light hover:text-gold underline underline-offset-4 px-2 py-2 transition-colors cursor-pointer"
            >
              Try AI Design Planner →
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-cream/20 max-w-lg">
            <div>
              <p className="text-2xl sm:text-3xl font-serif font-bold text-gold">15+</p>
              <p className="text-xs sm:text-sm text-cream/75 mt-1">Years Experience</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-serif font-bold text-gold">10 Yrs</p>
              <p className="text-xs sm:text-sm text-cream/75 mt-1">Written Plywood Assurance</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-serif font-bold text-gold">Mysore</p>
              <p className="text-xs sm:text-sm text-cream/75 mt-1">Own Plywood Unit</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
