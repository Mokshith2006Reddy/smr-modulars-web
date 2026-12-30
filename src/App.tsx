import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GeminiAdvisorModal } from './components/GeminiAdvisorModal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PricingPackages } from './components/PricingPackages';
import { ProjectGalleryModal } from './components/ProjectGalleryModal';
import { Projects } from './components/Projects';
import { QuoteModal } from './components/QuoteModal';
import { WhyUs } from './components/WhyUs';
import { FALLBACK_PROJECTS } from './data/fallbackProjects';
import { supabase } from './lib/supabase';
import type { Project, ServiceItem } from './types/database';

const FALLBACK_SERVICES: ServiceItem[] = [
  {
    id: 1,
    service_name: '15+ Years of Excellence',
    description:
      '15+ years in interior design backed by our Mysore plywood manufacturing unit and certified architects.',
    cover_image: '/images/smr/hero-interior.jpg',
    icon_name: 'award',
    display_order: 1,
  },
  {
    id: 2,
    service_name: 'POP Design',
    description:
      'Stunning Plaster of Paris ceiling designs that add elegance and character to your spaces.',
    cover_image: '/images/smr/pop-1.jpg',
    icon_name: 'paintbrush',
    display_order: 2,
  },
  {
    id: 3,
    service_name: 'TV Unit Design',
    description:
      'Modern, sleek TV unit designs that blend functionality with contemporary aesthetics.',
    cover_image: '/images/smr/tv-unit-1.jpg',
    icon_name: 'tv',
    display_order: 3,
  },
  {
    id: 4,
    service_name: 'Wardrobe Design',
    description:
      "Custom wardrobes designed to maximize storage while complementing your room's decor.",
    cover_image: '/images/smr/wardrobe-1.jpg',
    icon_name: 'door-closed',
    display_order: 4,
  },
  {
    id: 5,
    service_name: 'Modern Kitchen',
    description:
      'State-of-the-art modular kitchens that combine style, functionality, and durability.',
    cover_image: '/images/smr/kitchen-1.jpg',
    icon_name: 'chef-hat',
    display_order: 5,
  },
];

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
  }>({ open: false });
  const [advisorOpen, setAdvisorOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadCatalog() {
      setLoadingProjects(true);
      try {
        const [projectsRes, servicesRes] = await Promise.all([
          supabase
            .from('projects')
            .select(
              'id, project_name, category, description, location, cover_image, created_at, is_featured, project_images(id, project_id, image_url, image_title, display_order)'
            )
            .order('is_featured', { ascending: false })
            .order('id', { ascending: true }),
          supabase
            .from('services')
            .select('id, service_name, description, cover_image, icon_name, display_order')
            .order('display_order', { ascending: true }),
        ]);

        if (!cancelled && projectsRes.data && projectsRes.data.length > 0) {
          setProjects(projectsRes.data as Project[]);
        }
        if (!cancelled && servicesRes.data && servicesRes.data.length > 0) {
          setServices(servicesRes.data as ServiceItem[]);
        }
      } catch (err) {
        console.error('Failed to load SMR Modulars catalog:', err);
      } finally {
        if (!cancelled) setLoadingProjects(false);
      }
    }

    loadCatalog();
    return () => {
      cancelled = true;
    };
  }, []);

  // Support deep link ?project=<id>
  useEffect(() => {
    if (projects.length === 0) return;
    const params = new URLSearchParams(window.location.search);
    const projectIdParam = params.get('project');
    if (projectIdParam) {
      const found = projects.find((p) => String(p.id) === projectIdParam);
      if (found) setActiveProject(found);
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

  return (
    <div className="min-h-screen bg-obsidian text-foreground relative">
      <Header
        onOpenQuote={(defaultInterest) =>
          setQuoteModalState({ open: true, project: null, defaultInterest })
        }
      />

      <main>
        <Hero
          onOpenAdvisor={() => setAdvisorOpen(true)}
          onOpenQuote={(defaultInterest) =>
            setQuoteModalState({ open: true, project: null, defaultInterest })
          }
        />
        <div className="relative z-10">
          <About />
          <WhyUs
            services={services}
            onSelectServiceCategory={(category) => setSelectedCategory(category)}
            onOpenQuote={(serviceName) =>
              setQuoteModalState({ open: true, project: null, defaultInterest: serviceName })
            }
          />
          <PricingPackages
            onRequestQuote={(packageLabel) =>
              setQuoteModalState({ open: true, project: null, defaultInterest: packageLabel })
            }
          />
          <Projects
            projects={projects}
            loading={loadingProjects}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onOpenProject={openProjectGallery}
            onOpenAdvisor={() => setAdvisorOpen(true)}
          />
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
        onClose={() => setQuoteModalState({ open: false })}
      />

      <GeminiAdvisorModal
        open={advisorOpen}
        onClose={() => setAdvisorOpen(false)}
        onApplyRecommendationToQuote={(summary) => {
          setAdvisorOpen(false);
          setQuoteModalState({ open: true, defaultInterest: summary.split(':')[0] });
        }}
      />
    </div>
  );
}

export default App;
