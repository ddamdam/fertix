export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      companies: {
        Row: {
          id: string;
          name: string;
          type: string;
          category_id: string;
          subcategory_ids: string[];
          city: string;
          phone: string;
          email: string;
          description: string;
          portfolio: Json;
          rating: number;
          review_count: number;
          verified: boolean;
          google_maps_url: string | null;
          google_place_id: string | null;
          google_rating: number | null;
          google_review_count: number | null;
          google_reviews: Json;
          google_reviews_synced_at: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          type: string;
          category_id: string;
          subcategory_ids?: string[];
          city: string;
          phone: string;
          email?: string;
          description: string;
          portfolio?: Json;
          rating?: number;
          review_count?: number;
          verified?: boolean;
          google_maps_url?: string | null;
          google_place_id?: string | null;
          google_rating?: number | null;
          google_review_count?: number | null;
          google_reviews?: Json;
          google_reviews_synced_at?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["companies"]["Insert"]>;
      };
      contact_submissions: {
        Row: {
          id: string;
          company_id: string | null;
          company_name: string;
          email: string;
          phone: string;
          message: string;
          created_at: string;
        };
        Insert: {
          id: string;
          company_id?: string | null;
          company_name: string;
          email?: string;
          phone?: string;
          message: string;
          created_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["contact_submissions"]["Insert"]
        >;
      };
    };
  };
}
