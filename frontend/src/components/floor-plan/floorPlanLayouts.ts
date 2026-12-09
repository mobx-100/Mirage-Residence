import type { LayoutVariant } from '@/types/residence';

export interface PlanRoomPolygon {
  roomId: string;
  label: string;
  dimensions: string;
  x: number;
  y: number;
  w: number;
  h: number;
  surface: 'oak' | 'travertine' | 'wet' | 'terrace' | 'corridor';
}

export interface PlanDoorArc {
  cx: number;
  cy: number;
  r: number;
  startAngle: number;
  endAngle: number;
}

export interface PlanWallSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  kind: 'exterior' | 'interior' | 'glazing';
}

export interface ArchitecturalPlan {
  viewBoxWidth: number;
  viewBoxHeight: number;
  rooms: PlanRoomPolygon[];
  walls: PlanWallSegment[];
  doors: PlanDoorArc[];
  orientationLabel: string;
}

export const FLOOR_PLAN_LAYOUTS: Record<LayoutVariant, ArchitecturalPlan> = {
  'corner-3bed': {
    viewBoxWidth: 920,
    viewBoxHeight: 620,
    orientationLabel: 'SOUTHEAST · BISCAYNE BAY',
    rooms: [
      { roomId: 'master-bed', label: 'MASTER BEDROOM', dimensions: "18'6\" × 15'0\"", x: 70, y: 65, w: 235, h: 210, surface: 'oak' },
      { roomId: 'master-bath', label: 'MASTER SPA BATH', dimensions: "13'0\" × 10'6\"", x: 70, y: 275, w: 155, h: 155, surface: 'wet' },
      { roomId: 'foyer', label: 'FOYER & GALLERY', dimensions: "11'0\" × 8'6\"", x: 305, y: 65, w: 145, h: 210, surface: 'corridor' },
      { roomId: 'kitchen', label: 'CHEF KITCHEN', dimensions: "15'4\" × 12'0\"", x: 450, y: 65, w: 210, h: 190, surface: 'travertine' },
      { roomId: 'dining', label: 'FORMAL DINING', dimensions: "16'0\" × 13'6\"", x: 450, y: 255, w: 210, h: 175, surface: 'travertine' },
      { roomId: 'living', label: 'GREAT LIVING ROOM', dimensions: "24'6\" × 18'4\"", x: 225, y: 275, w: 225, h: 155, surface: 'travertine' },
      { roomId: 'bed-2', label: 'BEDROOM 02', dimensions: "14'0\" × 12'4\"", x: 660, y: 65, w: 185, h: 175, surface: 'oak' },
      { roomId: 'bath-2', label: 'BATH 02', dimensions: "9'0\" × 7'6\"", x: 660, y: 240, w: 92, h: 90, surface: 'wet' },
      { roomId: 'bath-3', label: 'BATH 03', dimensions: "8'6\" × 6'8\"", x: 752, y: 240, w: 93, h: 90, surface: 'wet' },
      { roomId: 'bed-3', label: 'BEDROOM 03', dimensions: "13'6\" × 11'8\"", x: 660, y: 330, w: 185, h: 100, surface: 'oak' },
      { roomId: 'balcony-1', label: 'EAST BAY TERRACE', dimensions: "28'0\" × 9'6\"", x: 70, y: 430, w: 590, h: 120, surface: 'terrace' },
      { roomId: 'balcony-2', label: 'CORNER BALCONY', dimensions: "18'0\" × 8'6\"", x: 660, y: 430, w: 185, h: 120, surface: 'terrace' },
    ],
    walls: [
      { x1: 70, y1: 65, x2: 845, y2: 65, kind: 'exterior' },
      { x1: 70, y1: 65, x2: 70, y2: 430, kind: 'glazing' },
      { x1: 845, y1: 65, x2: 845, y2: 430, kind: 'glazing' },
      { x1: 70, y1: 430, x2: 845, y2: 430, kind: 'glazing' },
      { x1: 305, y1: 65, x2: 305, y2: 275, kind: 'interior' },
      { x1: 450, y1: 65, x2: 450, y2: 275, kind: 'interior' },
      { x1: 70, y1: 275, x2: 305, y2: 275, kind: 'interior' },
      { x1: 225, y1: 275, x2: 225, y2: 430, kind: 'interior' },
      { x1: 660, y1: 65, x2: 660, y2: 430, kind: 'interior' },
      { x1: 660, y1: 240, x2: 845, y2: 240, kind: 'interior' },
      { x1: 660, y1: 330, x2: 845, y2: 330, kind: 'interior' },
      { x1: 752, y1: 240, x2: 752, y2: 330, kind: 'interior' },
    ],
    doors: [
      { cx: 345, cy: 65, r: 38, startAngle: 0, endAngle: 90 },
      { cx: 305, cy: 195, r: 34, startAngle: 90, endAngle: 180 },
      { cx: 180, cy: 275, r: 30, startAngle: 0, endAngle: 90 },
      { cx: 660, cy: 180, r: 32, startAngle: 0, endAngle: 90 },
      { cx: 660, cy: 360, r: 32, startAngle: 0, endAngle: 90 },
    ],
  },

  'bay-2bed': {
    viewBoxWidth: 920,
    viewBoxHeight: 620,
    orientationLabel: 'WEST · CORAL QUAY SUNSET',
    rooms: [
      { roomId: 'master-bed', label: 'MASTER BEDROOM', dimensions: "16'8\" × 13'10\"", x: 110, y: 75, w: 250, h: 215, surface: 'oak' },
      { roomId: 'master-bath', label: 'MASTER ENSUITE', dimensions: "11'6\" × 9'0\"", x: 110, y: 290, w: 165, h: 145, surface: 'wet' },
      { roomId: 'foyer', label: 'GALLERY ENTRY', dimensions: "10'4\" × 6'8\"", x: 360, y: 75, w: 135, h: 170, surface: 'corridor' },
      { roomId: 'kitchen', label: 'ARCHITECTURAL KITCHEN', dimensions: "14'0\" × 10'6\"", x: 495, y: 75, w: 190, h: 170, surface: 'travertine' },
      { roomId: 'living', label: 'LIVING SALON', dimensions: "21'0\" × 16'0\"", x: 275, y: 290, w: 230, h: 145, surface: 'travertine' },
      { roomId: 'dining', label: 'DINING AREA', dimensions: "13'6\" × 11'0\"", x: 505, y: 245, w: 180, h: 190, surface: 'travertine' },
      { roomId: 'bed-2', label: 'GUEST BEDROOM', dimensions: "13'4\" × 11'6\"", x: 685, y: 75, w: 155, h: 240, surface: 'oak' },
      { roomId: 'bath-2', label: 'GUEST BATH', dimensions: "8'8\" × 6'6\"", x: 685, y: 315, w: 155, h: 120, surface: 'wet' },
      { roomId: 'balcony-1', label: 'SUNSET WATERFRONT BALCONY', dimensions: "24'6\" × 8'6\"", x: 110, y: 435, w: 730, h: 110, surface: 'terrace' },
    ],
    walls: [
      { x1: 110, y1: 75, x2: 840, y2: 75, kind: 'exterior' },
      { x1: 110, y1: 75, x2: 110, y2: 435, kind: 'glazing' },
      { x1: 840, y1: 75, x2: 840, y2: 435, kind: 'glazing' },
      { x1: 110, y1: 435, x2: 840, y2: 435, kind: 'glazing' },
      { x1: 360, y1: 75, x2: 360, y2: 290, kind: 'interior' },
      { x1: 110, y1: 290, x2: 360, y2: 290, kind: 'interior' },
      { x1: 275, y1: 290, x2: 275, y2: 435, kind: 'interior' },
      { x1: 495, y1: 75, x2: 495, y2: 245, kind: 'interior' },
      { x1: 685, y1: 75, x2: 685, y2: 435, kind: 'interior' },
      { x1: 685, y1: 315, x2: 840, y2: 315, kind: 'interior' },
    ],
    doors: [
      { cx: 400, cy: 75, r: 36, startAngle: 0, endAngle: 90 },
      { cx: 360, cy: 215, r: 32, startAngle: 90, endAngle: 180 },
      { cx: 220, cy: 290, r: 30, startAngle: 0, endAngle: 90 },
      { cx: 685, cy: 220, r: 32, startAngle: 0, endAngle: 90 },
      { cx: 685, cy: 350, r: 28, startAngle: 0, endAngle: 90 },
    ],
  },

  'premium-4bed': {
    viewBoxWidth: 920,
    viewBoxHeight: 620,
    orientationLabel: 'NORTHEAST · HARBOR & BAY',
    rooms: [
      { roomId: 'master-bed', label: 'PRIMARY WING SUITE', dimensions: "20'0\" × 16'0\"", x: 60, y: 60, w: 220, h: 205, surface: 'oak' },
      { roomId: 'master-bath', label: 'PRIMARY SPA BATH', dimensions: "15'0\" × 11'0\"", x: 60, y: 265, w: 165, h: 155, surface: 'wet' },
      { roomId: 'foyer', label: 'ELEVATOR FOYER', dimensions: "13'0\" × 9'0\"", x: 280, y: 60, w: 145, h: 160, surface: 'corridor' },
      { roomId: 'kitchen', label: 'EXHIBITION KITCHEN', dimensions: "17'6\" × 13'0\"", x: 425, y: 60, w: 220, h: 160, surface: 'travertine' },
      { roomId: 'living', label: 'GRAND CORNER LIVING', dimensions: "28'0\" × 19'6\"", x: 225, y: 220, w: 245, h: 200, surface: 'travertine' },
      { roomId: 'dining', label: 'ENTERTAINING DINING', dimensions: "18'0\" × 14'0\"", x: 470, y: 220, w: 175, h: 200, surface: 'travertine' },
      { roomId: 'bed-2', label: 'BEDROOM 02', dimensions: "14'6\" × 12'6\"", x: 645, y: 60, w: 135, h: 140, surface: 'oak' },
      { roomId: 'bath-2', label: 'BATH 02', dimensions: "9'0\" × 7'0\"", x: 780, y: 60, w: 80, h: 140, surface: 'wet' },
      { roomId: 'bed-3', label: 'BEDROOM 03', dimensions: "14'0\" × 12'0\"", x: 645, y: 200, w: 135, h: 115, surface: 'oak' },
      { roomId: 'bath-3', label: 'BATH 03', dimensions: "8'6\" × 7'0\"", x: 780, y: 200, w: 80, h: 115, surface: 'wet' },
      { roomId: 'bed-4', label: 'BEDROOM 04 / LIBRARY', dimensions: "13'6\" × 12'0\"", x: 645, y: 315, w: 135, h: 105, surface: 'oak' },
      { roomId: 'bath-4', label: 'BATH 04', dimensions: "8'0\" × 6'6\"", x: 780, y: 315, w: 80, h: 105, surface: 'wet' },
      { roomId: 'balcony-1', label: 'WRAP-AROUND BAY TERRACE', dimensions: "34'0\" × 10'0\"", x: 225, y: 420, w: 635, h: 125, surface: 'terrace' },
      { roomId: 'balcony-2', label: 'PRIMARY TERRACE', dimensions: "20'0\" × 8'6\"", x: 60, y: 420, w: 165, h: 125, surface: 'terrace' },
    ],
    walls: [
      { x1: 60, y1: 60, x2: 860, y2: 60, kind: 'exterior' },
      { x1: 60, y1: 60, x2: 60, y2: 420, kind: 'glazing' },
      { x1: 860, y1: 60, x2: 860, y2: 420, kind: 'glazing' },
      { x1: 60, y1: 420, x2: 860, y2: 420, kind: 'glazing' },
      { x1: 280, y1: 60, x2: 280, y2: 220, kind: 'interior' },
      { x1: 60, y1: 265, x2: 225, y2: 265, kind: 'interior' },
      { x1: 225, y1: 220, x2: 225, y2: 420, kind: 'interior' },
      { x1: 425, y1: 60, x2: 425, y2: 220, kind: 'interior' },
      { x1: 645, y1: 60, x2: 645, y2: 420, kind: 'interior' },
      { x1: 645, y1: 200, x2: 860, y2: 200, kind: 'interior' },
      { x1: 645, y1: 315, x2: 860, y2: 315, kind: 'interior' },
      { x1: 780, y1: 60, x2: 780, y2: 420, kind: 'interior' },
    ],
    doors: [
      { cx: 325, cy: 60, r: 36, startAngle: 0, endAngle: 90 },
      { cx: 280, cy: 170, r: 32, startAngle: 90, endAngle: 180 },
      { cx: 645, cy: 130, r: 30, startAngle: 0, endAngle: 90 },
      { cx: 645, cy: 255, r: 28, startAngle: 0, endAngle: 90 },
      { cx: 645, cy: 360, r: 28, startAngle: 0, endAngle: 90 },
    ],
  },

  'penthouse-east': {
    viewBoxWidth: 920,
    viewBoxHeight: 620,
    orientationLabel: 'PANORAMIC EAST · SKY PENTHOUSE',
    rooms: [
      { roomId: 'master-bed', label: 'EAST PRIMARY SUITE', dimensions: "22'0\" × 17'0\"", x: 60, y: 60, w: 225, h: 205, surface: 'oak' },
      { roomId: 'master-bath', label: 'PRIMARY SANCTUARY BATH', dimensions: "17'0\" × 12'0\"", x: 60, y: 265, w: 175, h: 155, surface: 'wet' },
      { roomId: 'foyer', label: 'SKY ARRIVAL GALLERY', dimensions: "16'0\" × 10'0\"", x: 285, y: 60, w: 145, h: 155, surface: 'corridor' },
      { roomId: 'kitchen', label: 'CULINARY STUDIO', dimensions: "20'0\" × 14'0\"", x: 430, y: 60, w: 215, h: 155, surface: 'travertine' },
      { roomId: 'living', label: 'DOUBLE-ASPECT GREAT ROOM', dimensions: "34'0\" × 22'0\"", x: 235, y: 215, w: 245, h: 205, surface: 'travertine' },
      { roomId: 'dining', label: 'BAYFRONT DINING', dimensions: "20'0\" × 15'0\"", x: 480, y: 215, w: 165, h: 205, surface: 'travertine' },
      { roomId: 'bed-2', label: 'SUITE 02', dimensions: "15'6\" × 13'0\"", x: 645, y: 60, w: 135, h: 130, surface: 'oak' },
      { roomId: 'bath-2', label: 'BATH 02', dimensions: "9'6\" × 7'6\"", x: 780, y: 60, w: 80, h: 130, surface: 'wet' },
      { roomId: 'bed-3', label: 'SUITE 03', dimensions: "15'0\" × 12'6\"", x: 645, y: 190, w: 135, h: 120, surface: 'oak' },
      { roomId: 'bath-3', label: 'BATH 03', dimensions: "9'0\" × 7'0\"", x: 780, y: 190, w: 80, h: 120, surface: 'wet' },
      { roomId: 'bed-4', label: 'STUDY / SUITE 04', dimensions: "14'6\" × 12'6\"", x: 645, y: 310, w: 135, h: 110, surface: 'oak' },
      { roomId: 'bath-4', label: 'POWDER & BATH', dimensions: "9'0\" × 6'6\"", x: 780, y: 310, w: 80, h: 110, surface: 'wet' },
      { roomId: 'balcony-1', label: 'CANTILEVERED SKY PROMENADE', dimensions: "48'0\" × 11'0\"", x: 235, y: 420, w: 625, h: 130, surface: 'terrace' },
      { roomId: 'balcony-2', label: 'SUNRISE TERRACE', dimensions: "24'0\" × 10'0\"", x: 60, y: 420, w: 175, h: 130, surface: 'terrace' },
    ],
    walls: [
      { x1: 60, y1: 60, x2: 860, y2: 60, kind: 'exterior' },
      { x1: 60, y1: 60, x2: 60, y2: 420, kind: 'glazing' },
      { x1: 860, y1: 60, x2: 860, y2: 420, kind: 'glazing' },
      { x1: 60, y1: 420, x2: 860, y2: 420, kind: 'glazing' },
      { x1: 285, y1: 60, x2: 285, y2: 215, kind: 'interior' },
      { x1: 60, y1: 265, x2: 235, y2: 265, kind: 'interior' },
      { x1: 235, y1: 215, x2: 235, y2: 420, kind: 'interior' },
      { x1: 430, y1: 60, x2: 430, y2: 215, kind: 'interior' },
      { x1: 645, y1: 60, x2: 645, y2: 420, kind: 'interior' },
      { x1: 645, y1: 190, x2: 860, y2: 190, kind: 'interior' },
      { x1: 645, y1: 310, x2: 860, y2: 310, kind: 'interior' },
      { x1: 780, y1: 60, x2: 780, y2: 420, kind: 'interior' },
    ],
    doors: [
      { cx: 335, cy: 60, r: 38, startAngle: 0, endAngle: 90 },
      { cx: 285, cy: 165, r: 34, startAngle: 90, endAngle: 180 },
      { cx: 645, cy: 130, r: 30, startAngle: 0, endAngle: 90 },
      { cx: 645, cy: 250, r: 30, startAngle: 0, endAngle: 90 },
    ],
  },

  'penthouse-west': {
    viewBoxWidth: 920,
    viewBoxHeight: 620,
    orientationLabel: 'WEST · SKYLINE & SUNSET',
    rooms: [
      { roomId: 'master-bed', label: 'WEST PRIMARY SUITE', dimensions: "20'0\" × 16'0\"", x: 75, y: 65, w: 230, h: 210, surface: 'oak' },
      { roomId: 'master-bath', label: 'PRIMARY SPA BATH', dimensions: "15'0\" × 11'0\"", x: 75, y: 275, w: 165, h: 155, surface: 'wet' },
      { roomId: 'foyer', label: 'PENTHOUSE VESTIBULE', dimensions: "14'0\" × 9'0\"", x: 305, y: 65, w: 145, h: 170, surface: 'corridor' },
      { roomId: 'kitchen', label: 'CHEF ISLAND KITCHEN', dimensions: "18'0\" × 13'0\"", x: 450, y: 65, w: 210, h: 170, surface: 'travertine' },
      { roomId: 'living', label: 'SUNSET HORIZON SALON', dimensions: "30'0\" × 20'0\"", x: 240, y: 235, w: 245, h: 195, surface: 'travertine' },
      { roomId: 'dining', label: 'FORMAL DINING', dimensions: "18'0\" × 14'0\"", x: 485, y: 235, w: 175, h: 195, surface: 'travertine' },
      { roomId: 'bed-2', label: 'SUITE 02', dimensions: "14'6\" × 12'6\"", x: 660, y: 65, w: 185, h: 150, surface: 'oak' },
      { roomId: 'bath-2', label: 'BATH 02', dimensions: "9'0\" × 7'0\"", x: 660, y: 215, w: 92, h: 90, surface: 'wet' },
      { roomId: 'bath-3', label: 'BATH 03', dimensions: "8'6\" × 7'0\"", x: 752, y: 215, w: 93, h: 90, surface: 'wet' },
      { roomId: 'bed-3', label: 'SUITE 03', dimensions: "14'0\" × 12'0\"", x: 660, y: 305, w: 185, h: 125, surface: 'oak' },
      { roomId: 'balcony-1', label: 'SUNSET SKY TERRACE', dimensions: "40'0\" × 10'6\"", x: 75, y: 430, w: 585, h: 120, surface: 'terrace' },
      { roomId: 'balcony-2', label: 'NORTH BAY LOGGIA', dimensions: "20'0\" × 9'0\"", x: 660, y: 430, w: 185, h: 120, surface: 'terrace' },
    ],
    walls: [
      { x1: 75, y1: 65, x2: 845, y2: 65, kind: 'exterior' },
      { x1: 75, y1: 65, x2: 75, y2: 430, kind: 'glazing' },
      { x1: 845, y1: 65, x2: 845, y2: 430, kind: 'glazing' },
      { x1: 75, y1: 430, x2: 845, y2: 430, kind: 'glazing' },
      { x1: 305, y1: 65, x2: 305, y2: 235, kind: 'interior' },
      { x1: 75, y1: 275, x2: 240, y2: 275, kind: 'interior' },
      { x1: 240, y1: 235, x2: 240, y2: 430, kind: 'interior' },
      { x1: 450, y1: 65, x2: 450, y2: 235, kind: 'interior' },
      { x1: 660, y1: 65, x2: 660, y2: 430, kind: 'interior' },
      { x1: 660, y1: 215, x2: 845, y2: 215, kind: 'interior' },
      { x1: 660, y1: 305, x2: 845, y2: 305, kind: 'interior' },
      { x1: 752, y1: 215, x2: 752, y2: 305, kind: 'interior' },
    ],
    doors: [
      { cx: 345, cy: 65, r: 36, startAngle: 0, endAngle: 90 },
      { cx: 305, cy: 175, r: 32, startAngle: 90, endAngle: 180 },
      { cx: 660, cy: 165, r: 30, startAngle: 0, endAngle: 90 },
      { cx: 660, cy: 365, r: 30, startAngle: 0, endAngle: 90 },
    ],
  },
};

export function describeDoorArc(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(rad(startDeg));
  const y1 = cy + r * Math.sin(rad(startDeg));
  const x2 = cx + r * Math.cos(rad(endDeg));
  const y2 = cy + r * Math.sin(rad(endDeg));
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;
}
