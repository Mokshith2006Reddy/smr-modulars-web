import type { Project } from '../types/database';

export const FALLBACK_PROJECTS: Project[] = [
  {
    id: 1,
    project_name: 'Modern Modular Kitchen',
    category: 'Modular Kitchen',
    description:
      'Acrylic & high-gloss laminate kitchen built with BWR/Pure Gurjan Mysore plywood, SS pull-out baskets, and quartz counters.',
    location: 'Hyderabad',
    cover_image: '/images/smr/kitchen-1.jpg',
    created_at: '2026-01-10T00:00:00Z',
    is_featured: true,
    project_images: [
      { id: 101, project_id: 1, image_url: '/images/smr/kitchen-1.jpg', image_title: 'Kitchen Front Elevation', display_order: 1 },
      { id: 102, project_id: 1, image_url: '/images/details/kitchen-pantry.jpg', image_title: 'Tall Pantry Pull-Out Storage', display_order: 2 },
      { id: 103, project_id: 1, image_url: '/images/details/kitchen-countertop.jpg', image_title: 'Quartz Countertop & Under-Cabinet LED', display_order: 3 },
      { id: 104, project_id: 1, image_url: '/images/details/kitchen-drawers.jpg', image_title: 'Tandem Soft-Close Cutlery Drawers', display_order: 4 },
      { id: 105, project_id: 1, image_url: '/images/smr/kitchen-2.jpg', image_title: 'Completed Island Overview', display_order: 5 },
    ],
  },
  {
    id: 2,
    project_name: 'Walk-In Hinged & Sliding Wardrobe',
    category: 'Wardrobes',
    description:
      'Floor-to-ceiling wardrobe suite crafted in 19mm Mysore plywood with 1MM outer color mica, 0.8mm fabric interior, and soft-close hardware.',
    location: 'Bengaluru',
    cover_image: '/images/smr/wardrobe-1.jpg',
    created_at: '2026-01-12T00:00:00Z',
    is_featured: true,
    project_images: [
      { id: 201, project_id: 2, image_url: '/images/smr/wardrobe-1.jpg', image_title: 'Wardrobe Full Elevation', display_order: 1 },
      { id: 202, project_id: 2, image_url: '/images/details/wardrobe-shutter.jpg', image_title: 'Laminate Shutter & Profile Detail', display_order: 2 },
      { id: 203, project_id: 2, image_url: '/images/details/wardrobe-interior.jpg', image_title: 'Internal Partition & Loft Layout', display_order: 3 },
      { id: 204, project_id: 2, image_url: '/images/details/wardrobe-organizer.jpg', image_title: 'Soft-Close Accessory Organizers', display_order: 4 },
    ],
  },
  {
    id: 3,
    project_name: 'Fluted Walnut Entertainment TV Wall',
    category: 'TV Units',
    description:
      'Bespoke marble-finish and fluted timber entertainment wall with floating handleless credenza and concealed cable routing.',
    location: 'Hyderabad',
    cover_image: '/images/smr/tv-unit-1.jpg',
    created_at: '2026-01-14T00:00:00Z',
    is_featured: true,
    project_images: [
      { id: 301, project_id: 3, image_url: '/images/smr/tv-unit-1.jpg', image_title: 'Entertainment Wall Front View', display_order: 1 },
      { id: 302, project_id: 3, image_url: '/images/details/tv-fluted-panel.jpg', image_title: 'Factory Edge-Banded Timber Flutes', display_order: 2 },
      { id: 303, project_id: 3, image_url: '/images/details/tv-floating-console.jpg', image_title: 'Floating Credenza & Cove LED', display_order: 3 },
    ],
  },
  {
    id: 4,
    project_name: 'Open-Plan Luxury Living Room',
    category: 'Living Room',
    description:
      'Complete architect-designed living room combining custom paneling, crockery display units, and warm architectural cove lighting.',
    location: 'Mysore',
    cover_image: '/images/smr/living-room-1.jpg',
    created_at: '2026-01-16T00:00:00Z',
    is_featured: true,
    project_images: [
      { id: 401, project_id: 4, image_url: '/images/smr/living-room-1.jpg', image_title: 'Living Room Lounge & Wall Finish', display_order: 1 },
      { id: 402, project_id: 4, image_url: '/images/details/living-open-plan.jpg', image_title: 'Open Dining & Storage Perspective', display_order: 2 },
      { id: 403, project_id: 4, image_url: '/images/smr/hero-interior.jpg', image_title: 'Warm Lighting & Lounge Suite', display_order: 3 },
    ],
  },
  {
    id: 5,
    project_name: 'Tandem Glossy L-Shaped Kitchen',
    category: 'Modular Kitchen',
    description:
      'L-shaped modular kitchen engineered with heavy-duty Tandem channels, corner organizers, and stain-resistant acrylic shutters.',
    location: 'Vijayawada',
    cover_image: '/images/smr/kitchen-2.jpg',
    created_at: '2026-01-18T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 501, project_id: 5, image_url: '/images/smr/kitchen-2.jpg', image_title: 'L-Shaped Counter & Overhead Run', display_order: 1 },
      { id: 502, project_id: 5, image_url: '/images/details/kitchen-drawers.jpg', image_title: 'Tandem Drawers & SS Baskets', display_order: 2 },
      { id: 503, project_id: 5, image_url: '/images/details/kitchen-countertop.jpg', image_title: 'Seamless Quartz Worktop', display_order: 3 },
    ],
  },
  {
    id: 6,
    project_name: 'Warm Matte Parallel Kitchen',
    category: 'Modular Kitchen',
    description:
      'Compact parallel wet & dry kitchen built on BWP Pure Gurjan plywood with 10-year written waterproof assurance.',
    location: 'Hyderabad',
    cover_image: '/images/smr/kitchen-3.jpg',
    created_at: '2026-01-20T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 601, project_id: 6, image_url: '/images/smr/kitchen-3.jpg', image_title: 'Parallel Kitchen Corridor View', display_order: 1 },
      { id: 602, project_id: 6, image_url: '/images/details/kitchen-pantry.jpg', image_title: 'Pantry & Appliance Tower', display_order: 2 },
    ],
  },
  {
    id: 7,
    project_name: 'Backlit Marble Media Console',
    category: 'TV Units',
    description:
      'Floating marble-vein backdrop with warm perimeter LED strips and push-to-open storage drawers.',
    location: 'Chennai',
    cover_image: '/images/smr/tv-unit-2.jpg',
    created_at: '2026-01-22T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 701, project_id: 7, image_url: '/images/smr/tv-unit-2.jpg', image_title: 'Backlit Media Panel Elevation', display_order: 1 },
      { id: 702, project_id: 7, image_url: '/images/details/tv-floating-console.jpg', image_title: 'Lower Credenza Storage Detail', display_order: 2 },
    ],
  },
  {
    id: 8,
    project_name: 'Minimalist Living Room TV Showcase',
    category: 'TV Units',
    description:
      'Clean contemporary TV unit combining matte mica shutters and asymmetrical open shelf niches.',
    location: 'Tirupati',
    cover_image: '/images/smr/tv-unit-3.jpg',
    created_at: '2026-01-24T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 801, project_id: 8, image_url: '/images/smr/tv-unit-3.jpg', image_title: 'Full Media & Shelf Assembly', display_order: 1 },
      { id: 802, project_id: 8, image_url: '/images/details/tv-fluted-panel.jpg', image_title: 'Vertical Louver Accents', display_order: 2 },
    ],
  },
  {
    id: 9,
    project_name: 'Designer Full-Height TV & Crockery Unit',
    category: 'TV Units',
    description:
      'Integrated living-cum-dining media wall paired with fluted glass display cabinets and warm interior lighting.',
    location: 'Hyderabad',
    cover_image: '/images/smr/tv-unit-4.jpg',
    created_at: '2026-01-26T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 901, project_id: 9, image_url: '/images/smr/tv-unit-4.jpg', image_title: 'Integrated TV & Display Unit', display_order: 1 },
      { id: 902, project_id: 9, image_url: '/images/details/living-open-plan.jpg', image_title: 'Adjacent Living Transition', display_order: 2 },
    ],
  },
  {
    id: 10,
    project_name: 'Bronze Glass Sliding Wardrobe Suite',
    category: 'Wardrobes',
    description:
      'Alu-profile tinted glass doors with built-in sensor strip lighting and velvet accessory pull-outs.',
    location: 'Bengaluru',
    cover_image: '/images/smr/wardrobe-2.jpg',
    created_at: '2026-01-28T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 1001, project_id: 10, image_url: '/images/smr/wardrobe-2.jpg', image_title: 'Glass Sliding Shutter Elevation', display_order: 1 },
      { id: 1002, project_id: 10, image_url: '/images/details/wardrobe-vanity.jpg', image_title: 'Integrated Dressing Vanity Unit', display_order: 2 },
      { id: 1003, project_id: 10, image_url: '/images/details/wardrobe-organizer.jpg', image_title: 'Drawer Pull-Out Organizers', display_order: 3 },
    ],
  },
  {
    id: 11,
    project_name: 'Master Suite Loft-Top Wardrobe',
    category: 'Wardrobes',
    description:
      'Full-height bedroom wardrobe with seamless overhead loft compartments for maximum seasonal storage.',
    location: 'Mysore',
    cover_image: '/images/smr/wardrobe-3.jpg',
    created_at: '2026-01-30T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 1101, project_id: 11, image_url: '/images/smr/wardrobe-3.jpg', image_title: 'Bedroom Wardrobe & Loft Finish', display_order: 1 },
      { id: 1102, project_id: 11, image_url: '/images/details/wardrobe-interior.jpg', image_title: 'Shelving & Hanging Rods', display_order: 2 },
    ],
  },
  {
    id: 12,
    project_name: 'Two-Tone Matte Wardrobe & Dresser',
    category: 'Wardrobes',
    description:
      'Warm cream and walnut laminate combination paired with a sleek floating dressing console and backlit mirror.',
    location: 'Visakhapatnam',
    cover_image: '/images/smr/wardrobe-4.jpg',
    created_at: '2026-02-01T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 1201, project_id: 12, image_url: '/images/smr/wardrobe-4.jpg', image_title: 'Two-Tone Wardrobe Front', display_order: 1 },
      { id: 1202, project_id: 12, image_url: '/images/details/wardrobe-shutter.jpg', image_title: 'Handleless Matte Edge-Banding', display_order: 2 },
      { id: 1203, project_id: 12, image_url: '/images/details/wardrobe-vanity.jpg', image_title: 'Matching Dresser Station', display_order: 3 },
    ],
  },
  {
    id: 13,
    project_name: 'Stepped Architectural POP Cove Ceiling',
    category: 'POP Design',
    description:
      'Multi-layered Plaster of Paris ceiling with recessed 3000K profile lighting, magnetic tracks, and warm ambient glow.',
    location: 'Hyderabad',
    cover_image: '/images/smr/pop-1.jpg',
    created_at: '2026-02-03T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 1301, project_id: 13, image_url: '/images/smr/pop-1.jpg', image_title: 'Living & Dining POP Ceiling', display_order: 1 },
      { id: 1302, project_id: 13, image_url: '/images/details/pop-cove-detail.jpg', image_title: 'Recessed Cove Lighting Detail', display_order: 2 },
    ],
  },
  {
    id: 14,
    project_name: 'Curved Minimalist False Ceiling',
    category: 'POP Design',
    description:
      'Soft-radius GYPROC & POP designer ceiling preserving ceiling height while concealing curtain pelmets and AC vents.',
    location: 'Bengaluru',
    cover_image: '/images/smr/pop-2.jpg',
    created_at: '2026-02-05T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 1401, project_id: 14, image_url: '/images/smr/pop-2.jpg', image_title: 'Bedroom & Hall Ceiling Finish', display_order: 1 },
      { id: 1402, project_id: 14, image_url: '/images/details/pop-cove-detail.jpg', image_title: 'Perimeter Strip Glow', display_order: 2 },
    ],
  },
  {
    id: 15,
    project_name: 'Master Bedroom Upholstered Suite',
    category: 'Bedroom',
    description:
      'Complete master bedroom interior with cushioned headboard paneling, floating side tables, and integrated study desk.',
    location: 'Hyderabad',
    cover_image: '/images/smr/bedroom-1.jpg',
    created_at: '2026-02-07T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 1501, project_id: 15, image_url: '/images/smr/bedroom-1.jpg', image_title: 'Master Bedroom Overview', display_order: 1 },
      { id: 1502, project_id: 15, image_url: '/images/details/bedroom-headboard.jpg', image_title: 'Headboard Fluting & Side Table', display_order: 2 },
      { id: 1503, project_id: 15, image_url: '/images/details/bedroom-study.jpg', image_title: 'Built-In Study Desk & Shelving', display_order: 3 },
    ],
  },
  {
    id: 16,
    project_name: 'Modern Guest Bedroom & Study Suite',
    category: 'Bedroom',
    description:
      'Space-saving modular study table, overhead book storage, and bespoke hydraulic bed base crafted in Mysore factory plywood.',
    location: 'Mysore',
    cover_image: '/images/smr/bedroom-2.jpg',
    created_at: '2026-02-09T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 1601, project_id: 16, image_url: '/images/smr/bedroom-2.jpg', image_title: 'Guest Suite & Storage Bed', display_order: 1 },
      { id: 1602, project_id: 16, image_url: '/images/details/bedroom-study.jpg', image_title: 'Compact Study Workstation', display_order: 2 },
    ],
  },
  {
    id: 17,
    project_name: 'Floating Teak Vanity & Mirror Bath',
    category: 'Bathroom',
    description:
      'Boiling-water-proof Gurjan/HDHMR bathroom vanity unit with quartz countertop and backlit anti-fog LED mirror.',
    location: 'Hyderabad',
    cover_image: '/images/smr/bathroom-1.jpg',
    created_at: '2026-02-11T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 1701, project_id: 17, image_url: '/images/smr/bathroom-1.jpg', image_title: 'Floating Vanity & Mirror Cabinet', display_order: 1 },
    ],
  },
  {
    id: 18,
    project_name: 'Minimalist Spa Powder Room Vanity',
    category: 'Bathroom',
    description:
      'Moisture-resistant modular bathroom storage topped with monolithic marble counter and concealed laundry pullout.',
    location: 'Bengaluru',
    cover_image: '/images/smr/bathroom-2.jpg',
    created_at: '2026-02-13T00:00:00Z',
    is_featured: false,
    project_images: [
      { id: 1801, project_id: 18, image_url: '/images/smr/bathroom-2.jpg', image_title: 'Spa Vanity & Concealed Storage', display_order: 1 },
    ],
  },
];
