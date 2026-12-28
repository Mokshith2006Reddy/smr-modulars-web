import { useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenAdvisor: () => void;
}

const HERO_SCENES = [
  {
    src: '/images/smr/hero-interior.jpg',
    label: 'Bespoke Living Space',
    caption: 'Warm architectural oak & lighting',
  },
  {
    src: '/images/smr/kitchen-1.jpg',
    label: 'Modern Modular Kitchen',
    caption: 'BWP Marine Ply · Tandem & Acrylic',
  },
  {
    src: '/images/smr/wardrobe-1.jpg',
    label: 'Floor-to-Ceiling Wardrobes',
    caption: 'Soft-close & Motion LED Interiors',
  },
  {
    src: '/images/smr/bedroom-1.jpg',
    label: 'Master Bedroom Suite',
    caption: 'Custom Headboards & Study Units',
  },
  {
    src: '/images/smr/tv-unit-1.jpg',
    label: 'Floating TV & POP Design',
    caption: 'Fluted Wood & Warm Cove Glow',
  },
];

export function Hero({ onOpenAdvisor }: HeroProps) {
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeScene = HERO_SCENES[sceneIdx];

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-wood-dark">
      {/* Cinematic Multi-Scene Ken Burns Interior Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {HERO_SCENES.map((scene, idx) => (
          <img
            key={scene.src}
            src={scene.src}
            alt={scene.label}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-out animate-ken-burns ${
              idx === sceneIdx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Crisp Directional Editorial Vignette: keeps text high-contrast on left while letting real photography glow on right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, hsl(25 52% 10% / 0.90) 0%, hsl(25 46% 14% / 0.72) 44%, hsl(25 38% 14% / 0.28) 78%, hsl(25 40% 10% / 0.42) 100%)',
          }}
        />
        {/* Subtle Champagne Architectural Glow */}
        <div
          className="absolute -top-24 left-1/3 w-[520px] h-[520px] rounded-full pointer-events-none blur-3xl opacity-30"
          style={{
            background: 'radial-gradient(circle, hsl(38 85% 58% / 0.45), transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 container-max section-padding w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/15 border border-gold/35 backdrop-blur-md text-gold-light text-xs font-medium tracking-wider uppercase mb-5">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Welcome to SMR Modulars · Own Mysore Plywood Factory</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-cream leading-tight mb-6 drop-shadow-sm">
              Crafting Spaces That <span className="text-gradient-gold">Inspire</span>
            </h1>

            <p className="text-cream/90 text-lg md:text-xl leading-relaxed mb-8">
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
                className="inline-flex items-center justify-center gap-2 rounded-md px-8 py-3 font-medium border border-cream/40 bg-wood-dark/55 backdrop-blur-md text-cream hover:bg-cream/15 transition-colors duration-300 cursor-pointer"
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
                <p className="text-xs sm:text-sm text-cream/80 mt-1">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-serif font-bold text-gold">10 Yrs</p>
                <p className="text-xs sm:text-sm text-cream/80 mt-1">Written Plywood Assurance</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-serif font-bold text-gold">Mysore</p>
                <p className="text-xs sm:text-sm text-cream/80 mt-1">Own Plywood Unit</p>
              </div>
            </div>
          </div>

          {/* Interactive Live Showcase Card & Scene Selector on Bottom-Right */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="w-full max-w-sm rounded-2xl bg-wood-dark/70 backdrop-blur-xl border border-gold/30 p-4 shadow-elevated text-cream">
              <div className="flex items-center justify-between text-xs text-gold-light font-medium uppercase tracking-wider mb-1.5">
                <span>Featured Craft Showcase</span>
                <span>
                  0{sceneIdx + 1} / 0{HERO_SCENES.length}
                </span>
              </div>
              <p className="font-serif text-lg font-semibold text-cream">{activeScene.label}</p>
              <p className="text-xs text-cream/75 mt-0.5 mb-3">{activeScene.caption}</p>

              <div className="flex items-center gap-1.5">
                {HERO_SCENES.map((scene, idx) => (
                  <button
                    key={scene.src}
                    type="button"
                    aria-label={`Show ${scene.label}`}
                    onClick={() => setSceneIdx(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === sceneIdx ? 'w-8 bg-gold' : 'w-3 bg-cream/35 hover:bg-cream/65'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
