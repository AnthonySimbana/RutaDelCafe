export type Neighborhood = "La Mariscal" | "La Floresta";
export type LocationKind = "trabajo" | "casa" | "otro";

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  color: string;
  created_at: string;
}

export interface Cafe {
  id: string;
  stamp_number: number;
  name: string;
  neighborhood: Neighborhood | string;
  address: string | null;
  latitude: number;
  longitude: number;
  description: string | null;
  instagram: string | null;
  cover_image_url: string | null;
  created_at: string;
}

export interface Visit {
  id: string;
  cafe_id: string;
  visited: boolean;
  visited_at: string | null;
  rating: number | null;
  notes: string | null;
  visited_by: string | null;
  updated_at: string;
}

export interface Memory {
  id: string;
  cafe_id: string;
  user_id: string | null;
  photo_url: string;
  caption: string | null;
  created_at: string;
}

export interface AppLocation {
  id: string;
  user_id: string | null;
  label: string;
  kind: LocationKind | string;
  latitude: number;
  longitude: number;
  icon_color: string;
  created_at: string;
}

/** Cafetería combinada con su estado de visita, tal como se consume en la UI. */
export interface CafeWithVisit extends Cafe {
  visit: Visit | null;
  memories: Memory[];
}

export interface PassportProgress {
  visitadas: number;
  total: number;
  porcentaje: number;
}

// Tipado mínimo compatible con el cliente tipado de supabase-js.
// Si luego generas tipos con `supabase gen types typescript`, puedes
// reemplazar este archivo por el generado sin tocar el resto del código.
export interface Database {
  public: {
    Tables: {
      profiles: { Row: Profile; Insert: Partial<Profile>; Update: Partial<Profile> };
      cafes: { Row: Cafe; Insert: Partial<Cafe>; Update: Partial<Cafe> };
      visits: { Row: Visit; Insert: Partial<Visit>; Update: Partial<Visit> };
      memories: { Row: Memory; Insert: Partial<Memory>; Update: Partial<Memory> };
      locations: { Row: AppLocation; Insert: Partial<AppLocation>; Update: Partial<AppLocation> };
    };
    Views: {
      passport_progress: { Row: PassportProgress };
    };
  };
}
