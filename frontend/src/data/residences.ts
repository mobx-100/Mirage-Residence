import type { ApartmentUnit, AvailabilityStatus, FloorData, LayoutVariant, PanoramaRoom, RoomSpec } from '@/types/residence';

export const TOTAL_RESIDENTIAL_FLOORS = 22;

const ROOM_TEMPLATES: Record<LayoutVariant, RoomSpec[]> = {
  'corner-3bed': [
      { id: 'foyer', label: 'Private Foyer', dimensions: "11'0\" × 8'6\"", areaSqFt: 94, finish: 'Honed Silver Travertine', category: 'circulation' },
    { id: 'living', label: 'Great Living Room', dimensions: "24'6\" × 18'4\"", areaSqFt: 450, finish: 'Pale Nordic Oak & Acoustic Low-Iron Glazing', category: 'living' },
    { id: 'dining', label: 'Formal Dining Salon', dimensions: "16'0\" × 13'6\"", areaSqFt: 216, finish: 'Brushed Steel Cove & Limestone', category: 'dining' },
    { id: 'kitchen', label: 'Chef Kitchen', dimensions: "15'4\" × 12'0\"", areaSqFt: 184, finish: 'Blue Savoy Quartzite Island & Gaggenau Suite', category: 'kitchen' },
    { id: 'master-bed', label: 'Master Bedroom Suite', dimensions: "18'6\" × 15'0\"", areaSqFt: 278, finish: 'Fluted Walnut Wall & Acoustic Glazing', category: 'bedroom' },
    { id: 'master-bath', label: 'Master Spa Bath', dimensions: "13'0\" × 10'6\"", areaSqFt: 136, finish: 'Pietra Grey Marble & Freestanding Tub', category: 'bathroom' },
    { id: 'bed-2', label: 'Bedroom 02', dimensions: "14'0\" × 12'4\"", areaSqFt: 173, finish: 'Pale European Oak & Linen Cove', category: 'bedroom' },
    { id: 'bath-2', label: 'Bath 02', dimensions: "9'0\" × 7'6\"", areaSqFt: 68, finish: 'Honed Limestone & Dark Bronze Hardware', category: 'bathroom' },
    { id: 'bed-3', label: 'Bedroom 03 / Study', dimensions: "13'6\" × 11'8\"", areaSqFt: 158, finish: 'Smoked Oak & Custom Millwork', category: 'bedroom' },
    { id: 'bath-3', label: 'Bath 03 / Powder', dimensions: "8'6\" × 6'8\"", areaSqFt: 57, finish: 'Fluted Travertine Vanity', category: 'bathroom' },
    { id: 'balcony-1', label: 'East Bay Terrace', dimensions: "28'0\" × 9'6\"", areaSqFt: 266, finish: 'Porcelain Pavers & Cantilevered Glass Rail', category: 'balcony' },
    { id: 'balcony-2', label: 'South Corner Balcony', dimensions: "18'0\" × 8'6\"", areaSqFt: 153, finish: 'Architectural White Concrete Soffit', category: 'balcony' },
  ],
  'bay-2bed': [
    { id: 'foyer', label: 'Gallery Entry', dimensions: "10'4\" × 6'8\"", areaSqFt: 69, finish: 'Honed Limestone & Recessed Niche', category: 'circulation' },
    { id: 'living', label: 'Living Salon', dimensions: "21'0\" × 16'0\"", areaSqFt: 336, finish: 'Pale Oak Flooring & Floor-to-Ceiling Glass', category: 'living' },
    { id: 'dining', label: 'Dining Area', dimensions: "13'6\" × 11'0\"", areaSqFt: 148, finish: 'Bronze Pendant Drop & Plaster Ceiling', category: 'dining' },
    { id: 'kitchen', label: 'Architectural Kitchen', dimensions: "14'0\" × 10'6\"", areaSqFt: 147, finish: 'Honed Calacatta Slab & Charcoal Veneer', category: 'kitchen' },
    { id: 'master-bed', label: 'Master Bedroom', dimensions: "16'8\" × 13'10\"", areaSqFt: 230, finish: 'Acoustic Oak Panelling', category: 'bedroom' },
    { id: 'master-bath', label: 'Master Ensuite', dimensions: "11'6\" × 9'0\"", areaSqFt: 104, finish: 'Double Limestone Vanity & Rain Shower', category: 'bathroom' },
    { id: 'bed-2', label: 'Guest Bedroom', dimensions: "13'4\" × 11'6\"", areaSqFt: 153, finish: 'European White Oak', category: 'bedroom' },
    { id: 'bath-2', label: 'Guest Bath', dimensions: "8'8\" × 6'6\"", areaSqFt: 56, finish: 'Brushed Bronze & Travertine', category: 'bathroom' },
    { id: 'balcony-1', label: 'Sunset Waterfront Balcony', dimensions: "24'6\" × 8'6\"", areaSqFt: 208, finish: 'Cantilevered Concrete & Laminated Glass', category: 'balcony' },
  ],
  'premium-4bed': [
    { id: 'foyer', label: 'Private Elevator Foyer', dimensions: "13'0\" × 9'0\"", areaSqFt: 117, finish: 'Book-Matched Travertine Slabs', category: 'circulation' },
    { id: 'living', label: 'Grand Corner Living', dimensions: "28'0\" × 19'6\"", areaSqFt: 546, finish: 'Smoked Oak & Dual-Aspect Curtain Wall', category: 'living' },
    { id: 'dining', label: 'Entertaining Dining', dimensions: "18'0\" × 14'0\"", areaSqFt: 252, finish: 'Sculptural Cove & Bronze Trim', category: 'dining' },
    { id: 'kitchen', label: 'Exhibition & Prep Kitchen', dimensions: "17'6\" × 13'0\"", areaSqFt: 228, finish: 'Monolithic Quartzite & Wine Column', category: 'kitchen' },
    { id: 'master-bed', label: 'Primary Wing Suite', dimensions: "20'0\" × 16'0\"", areaSqFt: 320, finish: 'Fluted Charcoal Oak & Private Lounge', category: 'bedroom' },
    { id: 'master-bath', label: 'Primary Spa Bath', dimensions: "15'0\" × 11'0\"", areaSqFt: 165, finish: 'Stone Soaking Tub & Steam Enclosure', category: 'bathroom' },
    { id: 'bed-2', label: 'Bedroom 02', dimensions: "14'6\" × 12'6\"", areaSqFt: 181, finish: 'European Oak & Integrated Wardrobe', category: 'bedroom' },
    { id: 'bath-2', label: 'Bath 02', dimensions: "9'0\" × 7'0\"", areaSqFt: 63, finish: 'Honed Limestone', category: 'bathroom' },
    { id: 'bed-3', label: 'Bedroom 03', dimensions: "14'0\" × 12'0\"", areaSqFt: 168, finish: 'European Oak', category: 'bedroom' },
    { id: 'bath-3', label: 'Bath 03', dimensions: "8'6\" × 7'0\"", areaSqFt: 60, finish: 'Honed Limestone', category: 'bathroom' },
    { id: 'bed-4', label: 'Bedroom 04 / Library', dimensions: "13'6\" × 12'0\"", areaSqFt: 162, finish: 'Charcoal Oak Millwork', category: 'bedroom' },
    { id: 'bath-4', label: 'Bath 04 / Powder', dimensions: "8'0\" × 6'6\"", areaSqFt: 52, finish: 'Pietra Grey Stone', category: 'bathroom' },
    { id: 'balcony-1', label: 'Wrap-Around Bay Terrace', dimensions: "34'0\" × 10'0\"", areaSqFt: 340, finish: 'Sculptural Cantilevered Concrete Deck', category: 'balcony' },
    { id: 'balcony-2', label: 'Primary Suite Terrace', dimensions: "20'0\" × 8'6\"", areaSqFt: 170, finish: 'Limestone Pavers & Tropical Planter', category: 'balcony' },
  ],
  'penthouse-east': [
    { id: 'foyer', label: 'Sky Arrival Gallery', dimensions: "16'0\" × 10'0\"", areaSqFt: 160, finish: 'Vein-Cut Travertine & Bronze Portal', category: 'circulation' },
    { id: 'living', label: 'Double-Aspect Great Room', dimensions: "34'0\" × 22'0\"", areaSqFt: 748, finish: "12' Glass Curtain Wall & Smoked Oak", category: 'living' },
    { id: 'dining', label: 'Bayfront Dining Room', dimensions: "20'0\" × 15'0\"", areaSqFt: 300, finish: 'Architectural Linear Cove Lighting', category: 'dining' },
    { id: 'kitchen', label: 'Sculptural Culinary Studio', dimensions: "20'0\" × 14'0\"", areaSqFt: 280, finish: 'Honed Taj Mahal Island & Scullery', category: 'kitchen' },
    { id: 'master-bed', label: 'East Penthouse Primary Suite', dimensions: "22'0\" × 17'0\"", areaSqFt: 374, finish: 'Fluted Walnut & Panoramic Bay View', category: 'bedroom' },
    { id: 'master-bath', label: 'Primary Sanctuary Bath', dimensions: "17'0\" × 12'0\"", areaSqFt: 204, finish: 'Sculpted Limestone Tub & Dual Showers', category: 'bathroom' },
    { id: 'bed-2', label: 'Suite 02', dimensions: "15'6\" × 13'0\"", areaSqFt: 202, finish: 'Pale Oak & Walk-In Dressing', category: 'bedroom' },
    { id: 'bath-2', label: 'Bath 02', dimensions: "9'6\" × 7'6\"", areaSqFt: 71, finish: 'Travertine & Bronze', category: 'bathroom' },
    { id: 'bed-3', label: 'Suite 03', dimensions: "15'0\" × 12'6\"", areaSqFt: 188, finish: 'Pale Oak', category: 'bedroom' },
    { id: 'bath-3', label: 'Bath 03', dimensions: "9'0\" × 7'0\"", areaSqFt: 63, finish: 'Travertine & Bronze', category: 'bathroom' },
    { id: 'bed-4', label: 'Private Study / Suite 04', dimensions: "14'6\" × 12'6\"", areaSqFt: 181, finish: 'Charcoal Oak Panelling', category: 'bedroom' },
    { id: 'bath-4', label: 'Powder & Guest Bath', dimensions: "9'0\" × 6'6\"", areaSqFt: 58, finish: 'Brushed Bronze Vanity', category: 'bathroom' },
    { id: 'balcony-1', label: 'Cantilevered Sky Promenade', dimensions: "48'0\" × 11'0\"", areaSqFt: 528, finish: 'Summer Kitchen & Plunge Deck', category: 'balcony' },
    { id: 'balcony-2', label: 'Primary Sunrise Terrace', dimensions: "24'0\" × 10'0\"", areaSqFt: 240, finish: 'Architectural Stone Deck', category: 'balcony' },
  ],
  'penthouse-west': [
    { id: 'foyer', label: 'Penthouse Vestibule', dimensions: "14'0\" × 9'0\"", areaSqFt: 126, finish: 'Honed Limestone Gallery', category: 'circulation' },
    { id: 'living', label: 'Sunset Horizon Salon', dimensions: "30'0\" × 20'0\"", areaSqFt: 600, finish: 'Wide-Plank Oak & Curved Glass', category: 'living' },
    { id: 'dining', label: 'Formal Dining', dimensions: "18'0\" × 14'0\"", areaSqFt: 252, finish: 'Bronze Architectural Ceiling', category: 'dining' },
    { id: 'kitchen', label: 'Chef Island Kitchen', dimensions: "18'0\" × 13'0\"", areaSqFt: 234, finish: 'Monolithic Stone & Gaggenau Appliances', category: 'kitchen' },
    { id: 'master-bed', label: 'West Primary Suite', dimensions: "20'0\" × 16'0\"", areaSqFt: 320, finish: 'Fluted Charcoal Oak', category: 'bedroom' },
    { id: 'master-bath', label: 'Primary Spa Bath', dimensions: "15'0\" × 11'0\"", areaSqFt: 165, finish: 'Honed Marble & Freestanding Tub', category: 'bathroom' },
    { id: 'bed-2', label: 'Suite 02', dimensions: "14'6\" × 12'6\"", areaSqFt: 181, finish: 'European Oak', category: 'bedroom' },
    { id: 'bath-2', label: 'Bath 02', dimensions: "9'0\" × 7'0\"", areaSqFt: 63, finish: 'Travertine', category: 'bathroom' },
    { id: 'bed-3', label: 'Suite 03', dimensions: "14'0\" × 12'0\"", areaSqFt: 168, finish: 'European Oak', category: 'bedroom' },
    { id: 'bath-3', label: 'Bath 03', dimensions: "8'6\" × 7'0\"", areaSqFt: 60, finish: 'Travertine', category: 'bathroom' },
    { id: 'balcony-1', label: 'Sunset Sky Terrace', dimensions: "40'0\" × 10'6\"", areaSqFt: 420, finish: 'Sculptural Concrete Cantilever', category: 'balcony' },
    { id: 'balcony-2', label: 'North Bay Loggia', dimensions: "20'0\" × 9'0\"", areaSqFt: 180, finish: 'Porcelain Stone Deck', category: 'balcony' },
  ],
};

function formatPrice(baseMillions: number): string {
  return `$${baseMillions.toFixed(2)}M`;
}

function getFloorLabel(floorNumber: number): { label: string; shortLabel: string } {
  if (floorNumber === 22) return { label: 'Penthouse', shortLabel: 'PH' };
  if (floorNumber === 21) return { label: 'Sky Level 21', shortLabel: '21' };
  const padded = String(floorNumber).padStart(2, '0');
  return { label: `Level ${padded}`, shortLabel: padded };
}

function getStandardStatuses(floorNumber: number): [AvailabilityStatus, AvailabilityStatus, AvailabilityStatus] {
  // Deterministic realistic inventory across levels; Level 14 and most featured levels keep A Available, B Reserved, C Available
  if (floorNumber === 14 || floorNumber === 18 || floorNumber === 10) {
    return ['Available', 'Reserved', 'Available'];
  }
  if (floorNumber % 5 === 0) return ['Reserved', 'Available', 'Available'];
  if (floorNumber % 4 === 0) return ['Available', 'Reserved', 'Reserved'];
  if (floorNumber % 3 === 0) return ['Available', 'Available', 'Reserved'];
  return ['Available', 'Reserved', 'Available'];
}

function createFloor(floorNumber: number): FloorData {
  const { label, shortLabel } = getFloorLabel(floorNumber);
  const elevationFt = 56 + (floorNumber - 1) * 11.5;
  const elevationTag = `${Math.round(elevationFt)} FT`;

  if (floorNumber >= 21) {
    const isPh = floorNumber === 22;
    const ceilingHeight = isPh ? "12' 6\"" : "11' 6\"";
    const eastStatus: AvailabilityStatus = 'Available';
    const westStatus: AvailabilityStatus = isPh ? 'Reserved' : 'Available';

    const apartments: ApartmentUnit[] = [
      {
        id: `${shortLabel}-A`,
        unitCode: isPh ? 'PH-A' : `${shortLabel}A`,
        wingLabel: 'Residence A · East Bay Wing',
        floorNumber,
        floorLabel: label,
        type: isPh ? '4 Bed Penthouse Residence' : '4 Bed Sky Residence',
        layoutVariant: 'penthouse-east',
        areaSqFt: isPh ? 4450 : 4120,
        areaFormatted: isPh ? '4,450 sq. ft.' : '4,120 sq. ft.',
        bedrooms: 4,
        bathrooms: 4,
        balconies: 2,
        ceilingHeight,
        exposure: 'Panoramic Biscayne Bay & Sunrise Horizon',
        priceFormatted: formatPrice(isPh ? 9.85 : 7.95),
        status: eastStatus,
        summary:
          'Crowning eastern residence featuring a wraparound cantilevered sky terrace, private elevator arrival gallery, and unobstructed bay panoramas.',
        highlights: ['Private Elevator Foyer', 'Summer Kitchen Terrace', '12ft+ Acoustic Glazing', 'Wine & Scullery Pantry'],
        rooms: ROOM_TEMPLATES['penthouse-east'],
      },
      {
        id: `${shortLabel}-B`,
        unitCode: isPh ? 'PH-B' : `${shortLabel}B`,
        wingLabel: 'Residence B · West Sunset Wing',
        floorNumber,
        floorLabel: label,
        type: isPh ? '3 Bed Penthouse Residence' : '3 Bed Sky Residence',
        layoutVariant: 'penthouse-west',
        areaSqFt: isPh ? 3850 : 3580,
        areaFormatted: isPh ? '3,850 sq. ft.' : '3,580 sq. ft.',
        bedrooms: 3,
        bathrooms: 3,
        balconies: 2,
        ceilingHeight,
        exposure: 'Coral Quay Skyline & Sunset',
        priceFormatted: formatPrice(isPh ? 8.4 : 6.75),
        status: westStatus,
        summary:
          'Elevated western sky residence framed by sculptural curved balconies, warm travertine stonework, and golden-hour city views.',
        highlights: ['Curved Sunset Loggia', 'Gaggenau 400 Series Suite', 'Primary Spa Sanctuary', 'Private Service Entry'],
        rooms: ROOM_TEMPLATES['penthouse-west'],
      },
    ];

    return {
      floorNumber,
      label,
      shortLabel,
      elevationTag,
      ceilingHeight,
      apartments,
    };
  }

  const ceilingHeight = floorNumber >= 15 ? "10' 6\"" : "10' 0\"";
  const [statusA, statusB, statusC] = getStandardStatuses(floorNumber);
  const floorPremium = (floorNumber - 1) * 0.08;

  const apartments: ApartmentUnit[] = [
    {
      id: `${shortLabel}-A`,
      unitCode: `${shortLabel}A`,
      wingLabel: 'Apartment A',
      floorNumber,
      floorLabel: label,
      type: '3 Bed Corner Residence',
      layoutVariant: 'corner-3bed',
      areaSqFt: 2450,
      areaFormatted: '2,450 sq. ft.',
      bedrooms: 3,
      bathrooms: 3,
      balconies: 2,
      ceilingHeight,
      exposure: 'Southeast Biscayne Bay & Promenade',
      priceFormatted: formatPrice(3.25 + floorPremium),
      status: statusA,
      summary:
        'Expansive corner residence wrapped in floor-to-ceiling glazing with dual cantilevered terraces and seamless indoor-outdoor entertaining.',
      highlights: ['Dual-Aspect Corner Glass', 'Two Cantilevered Balconies', 'Taj Mahal Quartzite Island', 'Split Bedroom Privacy'],
      rooms: ROOM_TEMPLATES['corner-3bed'],
    },
    {
      id: `${shortLabel}-B`,
      unitCode: `${shortLabel}B`,
      wingLabel: 'Apartment B',
      floorNumber,
      floorLabel: label,
      type: '2 Bed Residence',
      layoutVariant: 'bay-2bed',
      areaSqFt: 1650,
      areaFormatted: '1,650 sq. ft.',
      bedrooms: 2,
      bathrooms: 2,
      balconies: 1,
      ceilingHeight,
      exposure: 'West Coral Quay & Palm Courtyard',
      priceFormatted: formatPrice(2.18 + floorPremium * 0.7),
      status: statusB,
      summary:
        'Refined two-bedroom sanctuary with generous open-plan living, sunlit western balcony, and tailored oak and limestone finishes.',
      highlights: ['24-Foot Waterfront Balcony', 'Open-Plan Dining Salon', 'Primary Walk-In Dressing', 'Acoustic Double Glazing'],
      rooms: ROOM_TEMPLATES['bay-2bed'],
    },
    {
      id: `${shortLabel}-C`,
      unitCode: `${shortLabel}C`,
      wingLabel: 'Apartment C',
      floorNumber,
      floorLabel: label,
      type: '4 Bed Premium Residence',
      layoutVariant: 'premium-4bed',
      areaSqFt: 3100,
      areaFormatted: '3,100 sq. ft.',
      bedrooms: 4,
      bathrooms: 4,
      balconies: 2,
      ceilingHeight,
      exposure: 'Northeast Bayfront & Harbor Channel',
      priceFormatted: formatPrice(4.45 + floorPremium * 1.15),
      status: statusC,
      summary:
        'Flagship four-bedroom floorplate featuring a private elevator foyer, exhibition kitchen, and panoramic bayfront wrap-around terrace.',
      highlights: ['Private Elevator Arrival', 'Exhibition & Prep Kitchen', '34-Foot Bay Terrace', 'Four En-Suite Baths'],
      rooms: ROOM_TEMPLATES['premium-4bed'],
    },
  ];

  return {
    floorNumber,
    label,
    shortLabel,
    elevationTag,
    ceilingHeight,
    apartments,
  };
}

// Ordered top-to-bottom (Penthouse down to Level 01) for the architectural floor selector
export const FLOORS: FloorData[] = Array.from({ length: TOTAL_RESIDENTIAL_FLOORS }, (_, idx) => {
  const floorNum = TOTAL_RESIDENTIAL_FLOORS - idx;
  return createFloor(floorNum);
});

export const DEFAULT_FLOOR_NUMBER = 14;

export function getFloorByNumber(floorNumber: number): FloorData {
  return FLOORS.find((f) => f.floorNumber === floorNumber) ?? FLOORS[0];
}

export const PANORAMA_ROOMS: PanoramaRoom[] = [
  {
    id: 'living',
    label: 'Living · Dining · Kitchen',
    subtitle: 'Open-Plan Waterfront Salon',
    dimensions: "38'0\" × 22'0\" Combined",
    imageUrl: '/panoramas/living-dining-kitchen.png',
    initialYaw: 0.35,
    description:
      'Honed limestone floors, fluted smoked oak millwork, and architectural recessed lighting framing unobstructed Biscayne Bay vistas.',
  },
  {
    id: 'bedroom',
    label: 'Master Bedroom Suite',
    subtitle: 'Private Corner Sanctuary',
    dimensions: "18'6\" × 15'0\"",
    imageUrl: '/panoramas/master-bedroom.png',
    initialYaw: -0.25,
    description:
      'Acoustic-insulated floor-to-ceiling balcony doors, custom dark slate headboard paneling, and soft coastal cove illumination.',
  },
  {
    id: 'bathroom',
    label: 'Master Spa Bath',
    subtitle: 'Limestone & Steel Ensuite',
    dimensions: "13'0\" × 10'6\"",
    imageUrl: '/panoramas/spa-bathroom.png',
    initialYaw: 0.1,
    description:
      'Sculpted freestanding matte stone soaking tub, walk-in glass rain shower, and floating double vanity with brushed architectural fittings.',
  },
];

export const APARTMENT_PREFERENCE_OPTIONS: string[] = [
  '2 Bed Residence (1,650 sq. ft.)',
  '3 Bed Corner Residence (2,450 sq. ft.)',
  '4 Bed Premium Residence (3,100 sq. ft.)',
  'Sky Residence · Level 21',
  'Penthouse Collection · Level 22',
];
