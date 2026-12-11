export interface Project {
  id: number;
  project_name: string;
  category: string;
  description: string;
  location: string | null;
  cover_image: string;
  created_at: string;
  is_featured: boolean;
  project_images?: ProjectImage[];
}

export interface ProjectImage {
  id: number;
  project_id: number;
  image_url: string;
  image_title: string;
  display_order: number;
}

export interface ServiceItem {
  id: number;
  service_name: string;
  description: string;
  cover_image: string;
  icon_name: string | null;
  display_order: number;
}

export interface EnquiryPayload {
  customer_name: string;
  phone_number: string;
  email?: string | null;
  project_id?: number | null;
  project_name?: string | null;
  service_interest?: string | null;
  message?: string | null;
  source?: string;
}
