export interface ClinicReview {
  name: string;
  rating: number;
  treatment: string;
  time: string;
  text: string;
}

export interface ClinicConfig {
  slug: string;
  clinic: string;
  area: string;
  doctor: string;
  specialtyBadge: string;
  phone: string;
  displayPhone: string;
  address: string;
  mapQuery: string;
  rating: string;
  reviewCount: string;
  reviews: ClinicReview[];
}

export declare const DEFAULT_CLINIC: ClinicConfig;
export declare const CLINICS: Record<string, ClinicConfig>;
export declare function getClinicConfig(): ClinicConfig;
