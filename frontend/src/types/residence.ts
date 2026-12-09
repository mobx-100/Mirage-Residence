export type AvailabilityStatus = 'Available' | 'Reserved';

export type TimeOfDay = 'day' | 'sunset' | 'night';

export type LayoutVariant =
  | 'corner-3bed'
  | 'bay-2bed'
  | 'premium-4bed'
  | 'penthouse-east'
  | 'penthouse-west';

export interface RoomSpec {
  id: string;
  label: string;
  dimensions: string;
  areaSqFt: number;
  finish: string;
  category: 'living' | 'dining' | 'kitchen' | 'bedroom' | 'bathroom' | 'balcony' | 'circulation';
}

export interface ApartmentUnit {
  id: string;
  unitCode: string; // e.g. "14A"
  wingLabel: string; // e.g. "Residence A"
  floorNumber: number;
  floorLabel: string;
  type: string;
  layoutVariant: LayoutVariant;
  areaSqFt: number;
  areaFormatted: string;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  ceilingHeight: string;
  exposure: string;
  priceFormatted: string;
  status: AvailabilityStatus;
  summary: string;
  highlights: string[];
  rooms: RoomSpec[];
}

export interface FloorData {
  floorNumber: number;
  label: string; // "Penthouse", "Sky Level 21", "Level 20", ...
  shortLabel: string; // "PH", "21", "20", ...
  elevationTag: string; // "248 FT"
  ceilingHeight: string;
  apartments: ApartmentUnit[];
}

export interface PanoramaRoom {
  id: 'living' | 'bedroom' | 'bathroom';
  label: string;
  subtitle: string;
  dimensions: string;
  imageUrl: string;
  initialYaw: number;
  description: string;
}
