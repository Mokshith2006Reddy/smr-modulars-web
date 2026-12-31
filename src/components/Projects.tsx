import { useMemo } from 'react';
import { Heart, Images, Layers, MapPin, Sparkles } from 'lucide-react';
import type { Project } from '../types/database';

interface ProjectsProps {
  projects: Project[];
  loading: boolean;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onOpenProject: (project: Project) => void;
  onOpenAdvisor: () => void;
  favoriteProjectIds: number[];
  onToggleFavoriteProject: (project: Project) => void;
}

const CATEGORY_ORDER = [
  'All',
  'Living Rooms',
  'Kitchens',
  'Bedrooms',
  'Wardrobes',
  'Complete Home Interiors',
];

function normalizeCategory(raw: string): string {
  const lower = raw.toLowerCase();
  if (lower.includes('kitchen')) return 'Kitchens';
  if (lower.includes('wardrobe')) return 'Wardrobes';
  if (lower.includes('bedroom')) return 'Bedrooms';
  if (lower.includes('living') || lower.includes('tv') || lower.includes('pop')) {
    return 'Living Rooms';
  }
  if (lower.includes('complete') || lower.includes('full')) return 'Complete Home Interiors';
  return raw;
}

export function Projects({
  projects,
  loading,
  selectedCategory,
  onSelectCategory,
  onOpenProject,
  onOpenAdvisor,
  favoriteProjectIds,
  onToggleFavoriteProject,
}: ProjectsProps) {
  const categories = useMemo(() => {
    const present = new Set(projects.map((p) => normalizeCategory(p.category)));
    const ordered = CATEGORY_ORDER.filter((c) => c === 'All' || present.has(c));
    for (const c of present) {
      if (!ordered.includes(c)) ordered.push(c);
    }
    return ordered;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter(
      (p) =>
        normalizeCategory(p.category) === selectedCategory ||
        p.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [projects, selectedCategory]);

  return (
    <section
      id="our-projects"
      className="section-padding bg-obsidian-elevated relative overflow-hidden border-t border-gold/20"
    >
      <div className="container-max">
        <div className="text-center mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-gold mb-2">
            Our Completed Portfolio
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1C1917] mb-4">
            Featured Executed Projects
          </h2>
          <p className="text-[#57534E] max-w-2xl mx-auto">
            Actual residential projects executed across 13+ years and 37+ completed installations—crafted
            at our Mysore wood manufacturing factory for homes in Hyderabad and surrounding areas.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const count =
              category === 'All'
                ? projects.length
                : projects.filter((p) => normalizeCategory(p.category) === category).length;
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer border ${
                  active
                    ? 'bg-[#1C1917] text-[#F0D08A] border-gold shadow-soft'
                    : 'bg-white/85 text-[#44403C] border-gold/25 hover:border-gold hover:text-[#1C1917]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`ml-1.5 text-xs ${
                    active ? 'text-[#F0D08A]' : 'text-[#78716C]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {loading && projects.length === 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-xl overflow-hidden bg-card border border-border animate-pulse"
              >
                <div className="aspect-[4/3] bg-muted" />
                <div className="p-4 space-y-2">
                  <div className="h-4 w-24 bg-muted rounded" />
                  <div className="h-5 w-48 bg-muted rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const photoCount = project.project_images?.length ?? 1;
              const isFav = favoriteProjectIds.includes(project.id);
              const hasBeforeAfter = Boolean(project.before_image && (project.after_image || project.cover_image));

              return (
                <article
                  key={project.id}
                  className="group card-elevated luxury-card-glow overflow-hidden relative"
                >
                  <button
                    type="button"
                    onClick={() => onToggleFavoriteProject(project)}
                    aria-label={isFav ? 'Remove from saved designs' : 'Save favorite design'}
                    title={isFav ? 'Saved to favorites' : 'Save favorite design'}
                    className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md border transition-colors cursor-pointer ${
                      isFav
                        ? 'bg-rose-600 text-white border-rose-500'
                        : 'bg-white/90 text-[#1C1917] border-gold/30 hover:bg-gold hover:text-white'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label={`Open gallery for ${project.project_name}`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-wood-dark/10">
                      <img
                        src={project.cover_image}
                        alt={project.project_name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/88 via-[#1C1917]/15 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

                      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 pr-12">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#1C1917]/95 text-[#F0D08A] backdrop-blur-sm border border-gold/50 shadow-md">
                          {project.category}
                        </span>
                        {project.property_type && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/95 text-[#1C1917] shadow-sm">
                            {project.property_type}
                          </span>
                        )}
                        {hasBeforeAfter && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-700 text-white shadow-sm">
                            <Layers className="w-2.5 h-2.5" />
                            Before &amp; After
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
                        <div className="min-w-0">
                          <h3 className="text-lg font-serif font-semibold leading-snug group-hover:text-[#F0D08A] transition-colors truncate">
                            {project.project_name}
                          </h3>
                          <div className="flex items-center gap-3 text-xs text-white/85 mt-0.5">
                            {project.location && (
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-[#F0D08A]" />
                                <span>{project.location}</span>
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 text-[#F0D08A]">
                              <Images className="w-3 h-3" />
                              <span>{photoCount} Photos</span>
                            </span>
                          </div>
                        </div>
                        <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded bg-white/20 text-white backdrop-blur-sm border border-white/30 group-hover:bg-gold group-hover:border-gold transition-colors">
                          Inspect
                        </span>
                      </div>
                    </div>

                    <div className="p-4 border-t border-gold/15 bg-white/60">
                      <p className="text-sm text-[#57534E] line-clamp-2">{project.description}</p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <p className="text-sm text-[#57534E]">
            Want curated finish recommendations for your apartment or villa?
          </p>
          <button
            type="button"
            onClick={onOpenAdvisor}
            className="btn-emerald inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask SMR DESIGN AI</span>
          </button>
        </div>
      </div>
    </section>
  );
}
