import { useMemo } from 'react';
import { Images, MapPin, Sparkles } from 'lucide-react';
import type { Project } from '../types/database';

interface ProjectsProps {
  projects: Project[];
  loading: boolean;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onOpenProject: (project: Project) => void;
  onOpenAdvisor: () => void;
}

const CATEGORY_ORDER = [
  'All',
  'Modular Kitchen',
  'TV Units',
  'Wardrobes',
  'POP Design',
  'Living Room',
  'Bedroom',
  'Bathroom',
];

export function Projects({
  projects,
  loading,
  selectedCategory,
  onSelectCategory,
  onOpenProject,
  onOpenAdvisor,
}: ProjectsProps) {
  const categories = useMemo(() => {
    const present = new Set(projects.map((p) => p.category));
    const ordered = CATEGORY_ORDER.filter((c) => c === 'All' || present.has(c));
    for (const c of present) {
      if (!ordered.includes(c)) ordered.push(c);
    }
    return ordered;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section id="projects" className="section-padding bg-luxury-warm relative overflow-hidden">
      <div className="container-max">
        <div className="text-center mb-10">
          <p className="text-gold font-medium mb-2">Our Portfolio</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse through our collection of completed projects crafted in our own wood factory.
            Click any project to explore its full multi-angle gallery, design details, and instant
            WhatsApp pricing.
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
                : projects.filter((p) => p.category === category).length;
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
                    ? 'bg-primary text-primary-foreground border-primary shadow-soft'
                    : 'bg-background/80 text-foreground/80 border-border hover:border-gold hover:text-primary'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`ml-1.5 text-xs ${
                    active ? 'text-gold-light' : 'text-muted-foreground'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {loading ? (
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

              return (
                <article
                  key={project.id}
                  className="group card-elevated overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-medium"
                >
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
                      <div className="absolute inset-0 bg-gradient-to-t from-wood-dark/80 via-wood-dark/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-wood-dark/85 text-gold-light backdrop-blur-sm border border-gold/30">
                          {project.category}
                        </span>
                        {project.is_featured && (
                          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gold text-accent-foreground">
                            Featured
                          </span>
                        )}
                      </div>

                      <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-background/90 text-foreground backdrop-blur-sm shadow-sm">
                        <Images className="w-3.5 h-3.5 text-gold" />
                        <span>{photoCount} Photos</span>
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-cream">
                        <div>
                          <h3 className="text-lg font-serif font-semibold leading-snug group-hover:text-gold-light transition-colors">
                            {project.project_name}
                          </h3>
                          {project.location && (
                            <p className="inline-flex items-center gap-1 text-xs text-cream/80 mt-0.5">
                              <MapPin className="w-3 h-3 text-gold" />
                              <span>{project.location}</span>
                            </p>
                          )}
                        </div>
                        <span className="shrink-0 text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded bg-cream/15 backdrop-blur-sm border border-cream/25 group-hover:bg-gold group-hover:text-accent-foreground group-hover:border-gold transition-colors">
                          View Gallery
                        </span>
                      </div>
                    </div>

                    <div className="p-4 bg-card">
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <p className="text-sm text-muted-foreground">
            Want a custom modular design tailored to your floor plan?
          </p>
          <button
            type="button"
            onClick={onOpenAdvisor}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-gold" />
            <span>Ask Our AI Design Planner</span>
          </button>
        </div>
      </div>
    </section>
  );
}
