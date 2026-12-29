import { Award, ChefHat, DoorClosed, Paintbrush, Sparkles, Tv } from 'lucide-react';
import type { ServiceItem } from '../types/database';

interface WhyUsProps {
  services: ServiceItem[];
  onSelectServiceCategory: (category: string) => void;
  onOpenQuote: (serviceName: string) => void;
}

const iconMap: Record<string, typeof Award> = {
  award: Award,
  paintbrush: Paintbrush,
  tv: Tv,
  'door-closed': DoorClosed,
  'chef-hat': ChefHat,
};

const serviceToCategory: Record<string, string> = {
  'POP Design': 'POP Design',
  'TV Unit Design': 'TV Units',
  'Wardrobe Design': 'Wardrobes',
  'Modern Kitchen': 'Modular Kitchen',
};

export function WhyUs({ services, onSelectServiceCategory, onOpenQuote }: WhyUsProps) {
  const handleCardClick = (serviceName: string) => {
    const mappedCategory = serviceToCategory[serviceName];
    if (mappedCategory) {
      onSelectServiceCategory(mappedCategory);
      const projectsSection = document.getElementById('projects');
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      onOpenQuote(serviceName);
    }
  };

  return (
    <section id="why-us" className="section-padding bg-obsidian-ambient relative overflow-hidden">
      <div className="container-max">
        <div className="text-center mb-12">
          <p className="text-gold font-medium mb-2">Why Choose Us</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            What Makes Us Different
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We combine traditional craftsmanship with modern design principles to create interiors
            that stand the test of time. Click any specialty to view completed projects or request a
            quote.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.icon_name ?? ''] ?? Sparkles;
            const mappedCategory = serviceToCategory[service.service_name];

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => handleCardClick(service.service_name)}
                className="group relative overflow-hidden card-elevated p-8 text-center hover:border-gold/50 hover:bg-gold/5 transition-all duration-300 cursor-pointer flex flex-col items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring hover:-translate-y-1 hover:shadow-elevated"
              >
                <div className="flex flex-col items-center">
                  <div className="inline-flex p-4 rounded-full bg-gold/10 group-hover:bg-gold/20 border border-gold/20 mb-6 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-gold group-hover:text-gold-light transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-foreground group-hover:text-gold-light mb-3 transition-colors duration-300">
                    {service.service_name}
                  </h3>
                  <p className="text-muted-foreground group-hover:text-foreground/85 transition-colors duration-300 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold group-hover:text-gold-light transition-colors">
                  {mappedCategory ? `Explore ${mappedCategory} →` : 'Book Consultation →'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
