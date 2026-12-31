export interface ProjectImage {
  id: number;
  project_id: number;
  image_url: string;
  image_title: string;
  display_order: number;
}

export interface Project {
  id: number;
  project_name: string;
  category: string;
  property_type?: string | null;
  description: string;
  location: string | null;
  cover_image: string;
  before_image?: string | null;
  after_image?: string | null;
  created_at: string;
  is_featured: boolean;
  project_images?: ProjectImage[];
}

export interface ServiceItem {
  id: number;
  service_name: string;
  description: string;
  cover_image: string;
  icon_name: string | null;
  display_order: number;
}

export interface DesignCategory {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  display_order: number;
  is_active: boolean;
}

export interface EnquiryPayload {
  customer_name: string;
  phone_number: string;
  email?: string | null;
  city?: string | null;
  property_type?: string | null;
  property_size?: string | null;
  budget?: string | null;
  preferred_date?: string | null;
  project_id?: number | null;
  project_name?: string | null;
  service_interest?: string | null;
  message?: string | null;
  floor_plan_path?: string | null;
  room_photo_path?: string | null;
  design_config_json?: Record<string, unknown> | null;
  source?: string;
}

export interface EnquiryRecord extends EnquiryPayload {
  id: number;
  status: string;
  admin_notes?: string | null;
  created_at: string;
}

export interface DesignConfigurationRecord {
  id?: string;
  share_code: string;
  room_type: string;
  config_json: Record<string, string>;
  customer_name?: string | null;
  customer_phone?: string | null;
  created_at?: string;
}

export interface SavedFavoriteDesign {
  id: string;
  kind?: '3d' | 'project';
  title: string;
  subtitle: string;
  shareCode?: string;
  roomType?: string;
  projectId?: number;
  thumbnail?: string;
  config?: Record<string, string>;
  savedAt: string;
}
