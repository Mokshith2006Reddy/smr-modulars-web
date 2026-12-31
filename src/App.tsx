import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { CinematicLoader } from './components/CinematicLoader';
import { Contact } from './components/Contact';
import { DreamHomeStudio } from './components/DreamHomeStudio';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { KitchenExperienceSection } from './components/KitchenExperienceSection';
import { PricingPackages } from './components/PricingPackages';
import { ProjectGalleryModal } from './components/ProjectGalleryModal';
import { Projects } from './components/Projects';
import { QuoteModal } from './components/QuoteModal';
import { SavedDesignsDrawer } from './components/SavedDesignsDrawer';
import {
  DEFAULT_SHOWROOM_CONFIG,
  type RoomId,
  type ShowroomConfig,
} from './types/showroom';
import { SmrDesignAiModal } from './components/SmrDesignAiModal';
import { WardrobeBedroomSection } from './components/WardrobeBedroomSection';
import { WhyUs } from './components/WhyUs';
import { FALLBACK_PROJECTS } from './data/fallbackProjects';
import { supabase } from './lib/supabase';
import type { Project, SavedFavoriteDesign, ServiceItem } from './types/database';

const LazyShowroom3D = lazy(() =>
  import('./components/Showroom3DExperience').then((mod) => ({
    default: mod.Showroom3DExperience,
  }))
);

const FALLBACK_SERVICES: ServiceItem[] = [
  {
    id: 1,
    service_name: 'Complete Home Interiors',
    description:
      'Turnkey design, Mysore factory manufacturing, and installation across Hyderabad & surrounding areas.',
    cover_image: '/images/smr/hero-interior.jpg',
    icon_name: 'home',
    display_order: 1,
  },
  {
    id: 2,
    service_name: 'Modular Kitchen Design',
    description:
      'L-shaped, U-shaped, parallel, island, and straight modular kitchens crafted with moisture-resistant boards.',
    cover_image: '/images/smr/kitchen-1.jpg',
    icon_name: 'chef-hat',
    display_order: 2,
  },
  {
    id: 3,
    service_name: 'Wardrobe Design',
    description:
      'Custom sliding, hinged, and walk-in wardrobes engineered in our Mysore wood manufacturing factory.',
    cover_image: '/images/smr/wardrobe-1.jpg',
    icon_name: 'door-closed',
    display_order: 3,
  },
];

const FAVORITES_STORAGE_KEY = 'smr_saved_favorites_v2';

export function App() {
  const [projects, setProjects] = useState<Project[]>(FALLBACK_PROJECTS);
  const [services, setServices] = useState<ServiceItem[]>(FALLBACK_SERVICES);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [quoteModalState, setQuoteModalState] = useState<{
    open: boolean;
    project?: Project | null;
    defaultInterest?: string;
    designConfig?: ShowroomConfig | null;
  }>({ open: false });

  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [shared3DConfig, setShared3DConfig] = useState<ShowroomConfig | null>(null);

  const [savedFavorites, setSavedFavorites] = useState<SavedFavoriteDesign[]>(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedFavoriteDesign[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(savedFavorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedFavorites]);

  const loadCatalog = useCallback(async () => {
    setLoadingProjects(true);
    try {
      const [projectsRes, servicesRes] = await Promise.all([
        supabase
          .from('projects')
          .select(
            'id, project_name, category, property_type, description, location, cover_image, before_image, after_image, created_at, is_featured, project_images(id, project_id, image_url, image_title, display_order)'
          )
          .order('is_featured', { ascending: false })
          .order('id', { ascending: true }),
        supabase
          .from('services')
          .select('id, service_name, description, cover_image, icon_name, display_order')
          .order('display_order', { ascending: true }),
      ]);

      if (projectsRes.data && projectsRes.data.length > 0) {
        setProjects(projectsRes.data as Project[]);
      }
      if (servicesRes.data && servicesRes.data.length > 0) {
        setServices(servicesRes.data as ServiceItem[]);
      }
    } catch (err) {
      console.error('Failed to load SMR Modulars catalog:', err);
    } finally {
      setLoadingProjects(false);
    }
  }, []);

  useEffect(() => {
    void loadCatalog();
  }, [loadCatalog]);

  // Support deep link ?project=<id> and ?design=<code>
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const projectIdParam = params.get('project');
    if (projectIdParam && projects.length > 0) {
      const found = projects.find((p) => String(p.id) === projectIdParam);
      if (found) setActiveProject(found);
    }

    const designCode = params.get('design');
    if (designCode) {
      supabase
        .from('design_configurations')
        .select('config_json')
        .eq('share_code', designCode)
        .maybeSingle()
        .then(({ data }) => {
          if (data?.config_json) {
            setShared3DConfig({
              ...DEFAULT_SHOWROOM_CONFIG,
              ...(data.config_json as Partial<ShowroomConfig>),
            });
            document.getElementById('experience-3d')?.scrollIntoView({ behavior: 'smooth' });
          }
        });
    }
  }, [projects]);

  const openProjectGallery = (project: Project) => {
    setActiveProject(project);
    const url = new URL(window.location.href);
    url.searchParams.set('project', String(project.id));
    window.history.replaceState({}, '', url.toString());
  };

  const closeProjectGallery = () => {
    setActiveProject(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('project');
    window.history.replaceState({}, '', url.toString());
  };

  const jumpTo3DRoom = (room: RoomId) => {
    setShared3DConfig({ ...DEFAULT_SHOWROOM_CONFIG, room });
    document.getElementById('experience-3d')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSave3DFavorite = (fav: SavedFavoriteDesign) => {
    setSavedFavorites((prev) => [{ ...fav, kind: '3d' }, ...prev.filter((i) => i.id !== fav.id)]);
  };

  const handleToggleFavoriteProject = (project: Project) => {
    const favId = `proj-${project.id}`;
    setSavedFavorites((prev) => {
      const exists = prev.some((item) => item.id === favId);
      if (exists) return prev.filter((item) => item.id !== favId);
      return [
        {
          id: favId,
          kind: 'project',
          projectId: project.id,
          title: project.project_name,
          subtitle: `${project.category}${project.location ? ` · ${project.location}` : ''}`,
          thumbnail: project.cover_image,
          savedAt: new Date().toISOString(),
        },
        ...prev,
      ];
    });
  };

  const favoriteProjectIds = savedFavorites
    .filter((f) => f.projectId)
    .map((f) => f.projectId as number);

  return (
    <div className="min-h-screen bg-obsidian text-foreground relative">
      <CinematicLoader />

      <Header
        onOpenQuote={(defaultInterest) =>
          setQuoteModalState({ open: true, project: null, defaultInterest })
        }
        onOpenSavedDesigns={() => setSavedDrawerOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        savedCount={savedFavorites.length}
      />

      <main>
        <Hero onOpenAi={() => setAiModalOpen(true)} />

        <div className="relative z-10">
          <WhyUs
            services={services}
            onSelectServiceCategory={(category) => setSelectedCategory(category)}
            onJumpTo3DRoom={jumpTo3DRoom}
            onOpenQuote={(serviceName) =>
              setQuoteModalState({ open: true, project: null, defaultInterest: serviceName })
            }
          />

          <Suspense
            fallback={
              <section id="experience-3d" className="section-padding bg-obsidian-ambient">
                <div className="container-max h-[460px] rounded-2xl bg-white/70 border border-gold/25 animate-pulse flex items-center justify-center text-sm text-[#57534E]">
                  Loading Interactive 3D Virtual Showroom...
                </div>
              </section>
            }
          >
            <LazyShowroom3D
              onRequestQuote={(summary, config) =>
                setQuoteModalState({
                  open: true,
                  project: null,
                  defaultInterest: summary,
                  designConfig: config,
                })
              }
              onSaveFavorite={handleSave3DFavorite}
              initialSharedConfig={shared3DConfig}
            />
          </Suspense>

          <KitchenExperienceSection
            onLaunch3DKitchen={() => jumpTo3DRoom('kitchen')}
            onRequestKitchenQuote={(label) =>
              setQuoteModalState({ open: true, project: null, defaultInterest: label })
            }
          />

          <WardrobeBedroomSection
            onLaunch3DWardrobe={() => jumpTo3DRoom('wardrobe')}
            onLaunch3DBedroom={() => jumpTo3DRoom('bedroom')}
            onRequestQuote={(label) =>
              setQuoteModalState({ open: true, project: null, defaultInterest: label })
            }
          />

          <DreamHomeStudio
            projects={projects}
            onOpenProject={openProjectGallery}
            onBookWithPlan={(summary) =>
              setQuoteModalState({ open: true, project: null, defaultInterest: summary })
            }
          />

          <Projects
            projects={projects}
            loading={loadingProjects}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onOpenProject={openProjectGallery}
            onOpenAdvisor={() => setAiModalOpen(true)}
            favoriteProjectIds={favoriteProjectIds}
            onToggleFavoriteProject={handleToggleFavoriteProject}
          />

          <PricingPackages
            onRequestQuote={(packageLabel) =>
              setQuoteModalState({ open: true, project: null, defaultInterest: packageLabel })
            }
          />

          <About />

          <Contact />
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
      <FloatingWhatsApp />

      <ProjectGalleryModal
        project={activeProject}
        onClose={closeProjectGallery}
        onRequestQuote={(project) => {
          closeProjectGallery();
          setQuoteModalState({ open: true, project });
        }}
      />

      <QuoteModal
        open={quoteModalState.open}
        project={quoteModalState.project}
        defaultInterest={quoteModalState.defaultInterest}
        designConfig={quoteModalState.designConfig}
        onClose={() => setQuoteModalState({ open: false })}
      />

      <SmrDesignAiModal
        open={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        onBookWithPlan={(summary) => {
          setAiModalOpen(false);
          setQuoteModalState({ open: true, project: null, defaultInterest: summary });
        }}
      />

      <SavedDesignsDrawer
        open={savedDrawerOpen}
        onClose={() => setSavedDrawerOpen(false)}
        savedDesigns={savedFavorites}
        onRemoveSaved={(id) =>
          setSavedFavorites((prev) => prev.filter((item) => item.id !== id))
        }
        onLoad3DConfig={(item) => {
          setSavedDrawerOpen(false);
          if (item.roomType) {
            setShared3DConfig({
              ...DEFAULT_SHOWROOM_CONFIG,
              room: item.roomType as RoomId,
              ...(item.config as Partial<ShowroomConfig>),
            });
          }
          document.getElementById('experience-3d')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenProjectById={(projectId) => {
          setSavedDrawerOpen(false);
          const found = projects.find((p) => p.id === projectId);
          if (found) openProjectGallery(found);
        }}
        onRequestQuoteForSaved={(label) => {
          setSavedDrawerOpen(false);
          setQuoteModalState({ open: true, project: null, defaultInterest: label });
        }}
      />

      <AdminDashboardModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        projects={projects}
        services={services}
        onRefreshCatalog={() => void loadCatalog()}
      />
    </div>
  );
}

export default App;
