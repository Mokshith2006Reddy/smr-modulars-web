import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Columns2,
  MapPin,
  MessageCircle,
  RotateCcw,
  Send,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/supabase';
import type { Project } from '../types/database';

interface ProjectGalleryModalProps {
  project: Project | null;
  onClose: () => void;
  onRequestQuote: (project: Project) => void;
}

export function ProjectGalleryModal({
  project,
  onClose,
  onRequestQuote,
}: ProjectGalleryModalProps) {
  const images = useMemo(() => {
    if (!project) return [];
    const sorted = [...(project.project_images ?? [])].sort(
      (a, b) => a.display_order - b.display_order
    );
    if (sorted.length > 0) return sorted;
    return [
      {
        id: 0,
        project_id: project.id,
        image_url: project.cover_image,
        image_title: `${project.project_name} - Overview`,
        display_order: 0,
      },
    ];
  }, [project]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [compareSlider, setCompareSlider] = useState(52);

  const hasBeforeAfter = Boolean(
    project?.before_image && (project?.after_image || project?.cover_image)
  );

  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Strictly reset gallery state whenever the selected project changes
  useEffect(() => {
    setCurrentIndex(0);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setCompareMode(false);
    setCompareSlider(52);
  }, [project?.id]);

  // Reset zoom/pan when switching slides
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [currentIndex]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(2.5, Number((prev + 0.5).toFixed(1))));
  };

  const handleZoomOut = () => {
    setZoom((prev) => {
      const next = Math.max(1, Number((prev - 0.5).toFixed(1)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Keyboard navigation & Escape close + body scroll lock
  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn();
      } else if (e.key === '-') {
        handleZoomOut();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, goPrev, goNext]);

  if (!project) return null;

  const activeImage = images[currentIndex] ?? images[0];

  const whatsappUrl = buildWhatsAppUrl(
    `Hello SMR Modulars! I'm interested in the "${project.project_name}" (${project.category}${
      project.location ? `, ${project.location}` : ''
    }) project. Please share design options, material details, and an estimate.`
  );

  // Mobile swipe navigation (when not zoomed in)
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    if (zoom > 1) {
      dragStartRef.current = { x: touch.clientX - pan.x, y: touch.clientY - pan.y };
      setIsDragging(true);
    } else {
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    }
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    if (zoom > 1 && dragStartRef.current) {
      const touch = e.touches[0];
      setPan({
        x: touch.clientX - dragStartRef.current.x,
        y: touch.clientY - dragStartRef.current.y,
      });
    }
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    setIsDragging(false);
    dragStartRef.current = null;

    if (zoom === 1 && touchStartRef.current && e.changedTouches.length === 1) {
      const touch = e.changedTouches[0];
      const dx = touch.clientX - touchStartRef.current.x;
      const dy = touch.clientY - touchStartRef.current.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    }
    touchStartRef.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.project_name} project gallery`}
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col text-cream"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-black/40">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gold text-accent-foreground">
              {project.category}
            </span>
            {project.location && (
              <span className="inline-flex items-center gap-1 text-xs text-cream/75">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                {project.location}
              </span>
            )}
            <span className="text-xs text-cream/60">
              • Photo {currentIndex + 1} of {images.length}
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-cream truncate mt-1">
            {project.project_name}
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {hasBeforeAfter && (
            <button
              type="button"
              onClick={() => setCompareMode((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                compareMode
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : 'bg-white/10 text-cream border-white/20 hover:bg-white/20'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span>{compareMode ? 'Viewing Before & After' : 'Before & After'}</span>
            </button>
          )}
          {/* Zoom Controls */}
          <div className="hidden sm:flex items-center gap-1 bg-white/10 rounded-lg p-1">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              aria-label="Zoom out"
              className="p-1.5 rounded hover:bg-white/15 disabled:opacity-40 cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-medium px-2 min-w-[3.2rem] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 2.5}
              aria-label="Zoom in"
              className="p-1.5 rounded hover:bg-white/15 disabled:opacity-40 cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={resetZoom}
                aria-label="Reset zoom"
                className="p-1.5 rounded hover:bg-white/15 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-cream transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Viewer + Details Split */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
        {/* Image Stage */}
        {compareMode && project.before_image ? (
          <div className="relative flex-1 min-h-[48vh] lg:min-h-0 flex flex-col items-center justify-center bg-black/70 p-4 sm:p-8 select-none">
            <div className="relative w-full max-w-4xl aspect-[16/10] rounded-xl overflow-hidden border border-white/20 shadow-2xl">
              <img
                src={project.after_image || project.cover_image}
                alt={`${project.project_name} Completed After`}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - compareSlider}% 0 0)` }}
              >
                <img
                  src={project.before_image}
                  alt={`${project.project_name} Site Before`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-gold shadow-[0_0_12px_rgba(240,208,138,0.9)] pointer-events-none"
                style={{ left: `${compareSlider}%` }}
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/75 text-white text-xs font-semibold">
                BEFORE / BASE SITE
              </span>
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-emerald-600/90 text-white text-xs font-semibold">
                AFTER / COMPLETED
              </span>
            </div>
            <div className="mt-4 w-full max-w-md flex items-center gap-3 text-xs text-cream/80">
              <span>Before</span>
              <input
                type="range"
                min={5}
                max={95}
                value={compareSlider}
                onChange={(e) => setCompareSlider(Number(e.target.value))}
                aria-label="Before and after comparison slider"
                className="flex-1 accent-[#D4A853] cursor-pointer"
              />
              <span>After</span>
            </div>
          </div>
        ) : (
        <div
          className="relative flex-1 min-h-[48vh] lg:min-h-0 flex items-center justify-center overflow-hidden select-none bg-black/50"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={(e) => {
            if (zoom <= 1) return;
            dragStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
            setIsDragging(true);
          }}
          onMouseMove={(e) => {
            if (!isDragging || !dragStartRef.current || zoom <= 1) return;
            setPan({
              x: e.clientX - dragStartRef.current.x,
              y: e.clientY - dragStartRef.current.y,
            });
          }}
          onMouseUp={() => {
            setIsDragging(false);
            dragStartRef.current = null;
          }}
          onMouseLeave={() => {
            setIsDragging(false);
            dragStartRef.current = null;
          }}
        >
          <img
            src={activeImage.image_url}
            alt={`${project.project_name} - ${activeImage.image_title}`}
            onClick={() => {
              if (zoom === 1) {
                setZoom(2);
              } else if (!isDragging) {
                resetZoom();
              }
            }}
            draggable={false}
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              transition: isDragging ? 'none' : 'transform 200ms ease-out',
            }}
            className={`max-h-full max-w-full object-contain px-10 sm:px-16 py-4 ${
              zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
            }`}
          />

          {/* Previous / Next Controls */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/60 hover:bg-gold hover:text-accent-foreground text-cream border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/60 hover:bg-gold hover:text-accent-foreground text-cream border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </>
          )}

          {/* Active Photo Caption Pill + Mobile Zoom */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 max-w-[92%]">
            <div className="px-4 py-1.5 rounded-full bg-black/75 border border-white/15 backdrop-blur-sm text-xs sm:text-sm font-medium text-cream truncate">
              {activeImage.image_title}
            </div>
            <button
              type="button"
              onClick={() => (zoom === 1 ? setZoom(2) : resetZoom())}
              aria-label={zoom === 1 ? 'Zoom in image' : 'Reset image zoom'}
              className="sm:hidden p-1.5 rounded-full bg-black/75 border border-white/15 text-cream"
            >
              {zoom === 1 ? <ZoomIn className="w-4 h-4" /> : <ZoomOut className="w-4 h-4" />}
            </button>
          </div>
        </div>
        )}

        {/* Project Details & Enquiry Sidebar */}
        <aside className="w-full lg:w-96 border-t lg:border-t-0 lg:border-l border-white/10 bg-wood-dark/95 p-5 sm:p-6 flex flex-col justify-between gap-5 overflow-y-auto">
          <div className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-gold font-semibold">
                Project Details
              </p>
              <h3 className="text-xl font-serif font-bold text-cream mt-1">
                {project.project_name}
              </h3>
              <p className="text-xs text-cream/70 mt-1">
                Category: <span className="text-gold-light">{project.category}</span>
                {project.property_type ? ` • Type: ${project.property_type}` : ''}
                {project.location ? ` • Location: ${project.location}` : ''}
              </p>
            </div>

            <p className="text-sm text-cream/85 leading-relaxed">{project.description}</p>

            <div className="rounded-lg bg-white/5 border border-white/10 p-3.5 text-xs text-cream/75 space-y-1.5">
              <p className="font-semibold text-cream">Included Craftsmanship:</p>
              <p>• Manufactured at our Mysore wood factory</p>
              <p>• Soft-close branded hardware &amp; moisture-resistant boards</p>
              <p>• Click image or use + / − to zoom, swipe or arrows to browse</p>
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 px-4 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Enquire on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => onRequestQuote(project)}
              className="w-full btn-accent inline-flex items-center justify-center gap-2 py-3 px-4 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Get Quote for This Project</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Bottom Thumbnail Strip */}
      {images.length > 1 && (
        <div className="border-t border-white/10 bg-black/60 px-4 py-3 overflow-x-auto">
          <div className="flex items-center gap-2.5 max-w-6xl mx-auto">
            {images.map((img, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={`${img.id}-${idx}`}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`View ${img.image_title}`}
                  className={`group relative shrink-0 w-20 sm:w-24 aspect-[4/3] rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                    isActive
                      ? 'border-gold ring-2 ring-gold/40 scale-105'
                      : 'border-white/15 opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.image_url}
                    alt={img.image_title}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
