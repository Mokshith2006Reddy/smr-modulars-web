import {
  Armchair,
  BedDouble,
  ChefHat,
  DoorClosed,
  Home,
  Layers,
  Paintbrush,
  Sofa,
  Sparkles,
  Tv,
  Box,
} from 'lucide-react';
import type { ServiceItem } from '../types/database';

interface WhyUsProps {
  services: ServiceItem[];
  onSelectServiceCategory: (category: string) => void;
  onJumpTo3DRoom: (roomId: 'living' | 'kitchen' | 'bedroom' | 'wardrobe' | 'dining' | 'tv' | 'apartment') => void;
  onOpenQuote: (serviceName: string) => void;
}

const CORE_SERVICES: Array<{
  name: string;
  description: string;
  icon: typeof Home;
  category?: string;
  room3d?: 'living' | 'kitchen' | 'bedroom' | 'wardrobe' | 'dining' | 'tv' | 'apartment';
}> = [
  {
    name: 'Complete Home Interiors',
    description:
      'End-to-end turnkey home design, factory modular manufacturing in Mysore, and precision installation in Hyderabad and surrounding areas.',
    icon: Home,
    category: 'Complete Home Interiors',
    room3d: 'apartment',
  },
  {
    name: 'Modular Kitchen Design',
    description:
      'L-shaped, U-shaped, parallel, island, and straight modular kitchens crafted with moisture-resistant boards and smooth hardware.',
    icon: ChefHat,
    category: 'Kitchens',
    room3d: 'kitchen',
  },
  {
    name: 'Wardrobe Design',
    description:
      'Sliding, hinged, and walk-in wardrobes engineered in our Mysore factory with organized loft and accessory storage.',
    icon: DoorClosed,
    category: 'Wardrobes',
    room3d: 'wardrobe',
  },
  {
    name: 'Living Room Design',
    description:
      'Cohesive living spaces uniting custom panelling, console storage, seating harmony, and warm ambient lighting.',
    icon: Sofa,
    category: 'Living Rooms',
    room3d: 'living',
  },
  {
    name: 'TV Unit Design',
    description:
      'Architectural entertainment walls with concealed cable routing, fluted wood slats, stone laminates, and floating cabinets.',
    icon: Tv,
    category: 'Living Rooms',
    room3d: 'tv',
  },
  {
    name: 'Bedroom Interiors',
    description:
      'Restful master and guest bedrooms with bespoke headboards, study desks, bedside consoles, and integrated storage.',
    icon: BedDouble,
    category: 'Bedrooms',
    room3d: 'bedroom',
  },
  {
    name: 'False Ceiling and POP Design',
    description:
      'Layered Plaster of Paris (POP) ceiling profiles with warm cove lighting that elevate spatial depth and atmosphere.',
    icon: Paintbrush,
    category: 'Living Rooms',
    room3d: 'living',
  },
  {
    name: 'Custom Furniture',
    description:
      'Made-to-measure crockery units, dining consoles, foyer benches, pooja mandirs, and study workstations.',
    icon: Armchair,
    category: 'Complete Home Interiors',
    room3d: 'dining',
  },
  {
    name: 'Complete Residential Interior Solutions',
    description:
      'Single-point responsibility from 3D concept visualization to Mysore factory fabrication and timely handover.',
    icon: Layers,
    category: 'Complete Home Interiors',
    room3d: 'apartment',
  },
];

export function WhyUs({
  services,
  onSelectServiceCategory,
  onJumpTo3DRoom,
  onOpenQuote,
}: WhyUsProps) {
  const mergedServices = CORE_SERVICES.map((core) => {
    const dbMatch = services.find(
      (s) => s.service_name.toLowerCase() === core.name.toLowerCase()
    );
    return {
      ...core,
      description: dbMatch?.description || core.description,
    };
  });

  const handleOpenPortfolio = (category?: string, fallbackName?: string) => {
    if (category) {
      onSelectServiceCategory(category);
      document.getElementById('our-projects')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      onOpenQuote(fallbackName || 'Interior Design');
    }
  };

  return (
    <section
      id="our-designs"
      className="section-padding bg-obsidian-ambient relative overflow-hidden border-t border-gold/20"
    >
      <div className="container-max">
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-gold mb-2">
            Our Designs &amp; Capabilities
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1C1917] mb-4">
            Complete Residential Interior Solutions
          </h2>
          <p className="text-[#57534E] max-w-2xl mx-auto">
            Backed by 13+ years of interior craftsmanship, 37+ completed projects, and our wood
            manufacturing factory in Mysore—serving homeowners across Hyderabad and surrounding
            areas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mergedServices.map((service) => {
            const Icon = service.icon ?? Sparkles;

            return (
              <div
                key={service.name}
                className="group relative overflow-hidden card-elevated p-7 flex flex-col justify-between hover:border-gold/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
              >
                <div>
                  <div className="inline-flex p-3.5 rounded-2xl bg-gold/10 group-hover:bg-gold/20 border border-gold/25 mb-5 transition-colors">
                    <Icon className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-[#1C1917] mb-2.5">
                    {service.name}
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{service.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-gold/15 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenPortfolio(service.category, service.name)}
                    className="text-xs font-semibold uppercase tracking-wider text-gold hover:text-[#9A6B16] transition-colors cursor-pointer"
                  >
                    View Projects →
                  </button>
                  {service.room3d && (
                    <button
                      type="button"
                      onClick={() => onJumpTo3DRoom(service.room3d!)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#1C1917] text-[#F0D08A] hover:bg-gold hover:text-[#1C1917] transition-colors cursor-pointer"
                    >
                      <Box className="w-3 h-3" />
                      <span>Preview in 3D</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
