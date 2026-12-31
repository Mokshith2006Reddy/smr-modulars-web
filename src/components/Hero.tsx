import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, Box, Factory, MapPin, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenAi: () => void;
}

export function Hero({ onOpenAi }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const gridBgRef = useRef<HTMLDivElement>(null);
  const scrollPhotoARef = useRef<HTMLImageElement>(null);
  const scrollPhotoBRef = useRef<HTMLImageElement>(null);
  const heroHeadingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroHeadingRef.current) {
        gsap.fromTo(
          heroHeadingRef.current.children,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.1, ease: 'power3.out' }
        );
      }
    }, containerRef);

    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const syncMetrics = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const handleScroll = () => {
      const sy = window.scrollY;
      if (maxScroll < 10) syncMetrics();
      const ratio = Math.min(1, Math.max(0, sy / maxScroll));

      if (gridBgRef.current) {
        gridBgRef.current.style.transform = `translate3d(0, ${-(sy * 0.16) % 88}px, 0)`;
      }
      const shiftPct = -(ratio * 7).toFixed(3);
      if (scrollPhotoARef.current) {
        scrollPhotoARef.current.style.transform = `translate3d(0, ${shiftPct}%, 0)`;
        scrollPhotoARef.current.style.opacity = String(Math.max(0.08, 0.94 - ratio * 0.92));
      }
      if (scrollPhotoBRef.current) {
        scrollPhotoBRef.current.style.transform = `translate3d(0, ${shiftPct}%, 0)`;
        scrollPhotoBRef.current.style.opacity = String(Math.min(0.88, ratio * 1.15));
      }
    };

    const ro = new ResizeObserver(() => {
      syncMetrics();
      handleScroll();
    });
    ro.observe(document.body);
    window.addEventListener('resize', syncMetrics, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      ctx.revert();
      ro.disconnect();
      window.removeEventListener('resize', syncMetrics);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[100dvh] pt-24 pb-12 px-4 sm:px-8 flex flex-col justify-between overflow-x-clip select-none"
    >
      {/* Full-Page Fixed Hardware-Composited 3D Architectural Backdrop */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#FAF7F0]">
        <img
          ref={scrollPhotoARef}
          src="/images/smr/bg-3d-hero.jpg"
          alt="SMR Modulars luxury modern living room and kitchen visualization"
          className="absolute inset-x-0 -top-[2%] w-full h-[112%] object-cover saturate-110 will-change-transform"
          style={{ opacity: 0.94 }}
        />
        <img
          ref={scrollPhotoBRef}
          src="/images/smr/bg-3d-showcase.jpg"
          alt="SMR Modulars walk-in wardrobe and interior suite"
          className="absolute inset-x-0 -top-[2%] w-full h-[112%] object-cover saturate-110 will-change-transform"
          style={{ opacity: 0 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(250,247,240,0.78) 0%, rgba(250,247,240,0.44) 45%, rgba(250,247,240,0.12) 78%, rgba(250,247,240,0.24) 100%)',
          }}
        />
        <div
          className="animate-champ-a will-change-transform absolute -top-24 -right-24 w-[50vw] h-[50vw] max-w-[720px] max-h-[720px] rounded-full opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(212,168,83,0.25) 0%, rgba(212,168,83,0.06) 45%, transparent 72%)',
          }}
        />
      </div>

      {/* Fixed Lightweight Scroll-Linked Architectural Blueprint Grid */}
      <div
        ref={gridBgRef}
        className="fixed -top-[88px] inset-x-0 -bottom-[88px] pointer-events-none z-0 opacity-45 will-change-transform"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(184,134,45,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(184,134,45,0.07) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      {/* Cinematic Foreground Showcase */}
      <div className="container-max w-full relative z-10 my-auto py-8">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div ref={heroHeadingRef} className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 glass-pill rounded-full px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.22em] text-[#8C6115]">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>SMR MODULARS · Beyond Interiors. Beyond Imagination.</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-bold tracking-tight leading-[1.06] text-[#1C1917]">
              YOUR DREAM HOME.
              <br />
              <span className="text-gradient-gold">OUR MASTERPIECE.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#44403C] max-w-xl leading-relaxed font-normal">
              Transforming spaces into extraordinary living experiences through intelligent design
              and exceptional craftsmanship.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => scrollTo('our-designs')}
                className="btn-emerald inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide cursor-pointer"
              >
                <span>EXPLORE OUR DESIGNS</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('dream-studio')}
                className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide text-[#1C1917] hover:border-gold hover:bg-gold/10 transition-colors cursor-pointer"
              >
                <span>DESIGN YOUR DREAM HOME</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollTo('experience-3d')}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#1C1917] bg-white/85 border border-gold/35 hover:border-gold rounded-full px-4 py-2 transition-colors cursor-pointer"
              >
                <Box className="w-4 h-4 text-gold" />
                <span>EXPLORE 3D EXPERIENCE ↓</span>
              </button>

              <button
                type="button"
                onClick={onOpenAi}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-800 bg-emerald-600/10 border border-emerald-600/30 hover:bg-emerald-600/20 rounded-full px-4 py-2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask SMR DESIGN AI</span>
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-5 max-w-md lg:ml-auto">
              <div className="flex items-center justify-between border-b border-gold/20 pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
                  Mysore Factory Direct
                </span>
                <span className="text-xs font-medium text-emerald-700 bg-emerald-600/10 px-2.5 py-0.5 rounded-full border border-emerald-600/25">
                  Hyderabad &amp; Surroundings
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/80 border border-gold/20 p-3.5">
                  <div className="font-serif text-2xl font-bold text-gold">13+ Years</div>
                  <div className="text-xs text-[#57534E] mt-0.5">Interior Experience</div>
                </div>
                <div className="rounded-2xl bg-white/80 border border-gold/20 p-3.5">
                  <div className="font-serif text-2xl font-bold text-[#1C1917]">37+</div>
                  <div className="text-xs text-[#57534E] mt-0.5">Completed Projects</div>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-[#44403C]">
                <div className="flex items-start gap-2.5">
                  <Factory className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>
                    In-house wood manufacturing factory in <strong className="text-[#1C1917]">Mysore</strong> delivering precision modular finishes.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>
                    Serving independent houses, apartments, villas &amp; architects across <strong className="text-[#1C1917]">Hyderabad and surrounding areas</strong>.
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollTo('experience-3d')}
                className="w-full btn-emerald rounded-xl py-3 px-4 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Box className="w-4 h-4" />
                <span>Launch 3D Virtual Showroom (7 Rooms)</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="container-max w-full relative z-10 flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={() => scrollTo('our-designs')}
          className="glass-pill rounded-full px-4 py-2 text-xs font-mono text-[#1C1917] hover:text-gold hover:border-gold transition-colors inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Scroll to Explore Our 9 Bespoke Services</span>
          <ArrowDown className="w-3.5 h-3.5 text-gold animate-bounce" />
        </button>
      </div>
    </section>
  );
}
