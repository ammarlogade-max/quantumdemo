export type Language = 'en' | 'mr' | 'hi';

export type EstablishmentType = 'clinic' | 'hospital' | 'lab';

export type RateCategory = 'rooms' | 'consult' | 'procedures' | 'diagnostics';

export interface LocalizedText {
  en: string;
  mr: string;
  hi: string;
}

export interface RateItem {
  id: string;
  category: RateCategory;
  rate: number;
  turnaround: LocalizedText;
  name: LocalizedText;
  description: LocalizedText;
  featuredFor?: EstablishmentType[];
  cashlessEligible?: boolean;
  isPerDay?: boolean;
}

export interface ClinicConfig {
  name: string;
  type: EstablishmentType;
  city: string;
  address: string;
  phone: string;
  doctorName: string;
  doctorQualification: string;
  doctorExperience: string;
}

export interface URLBootFlags {
  openAdmin: boolean;
  hideAdmin: boolean;
  hasCustomParams: boolean;
}
