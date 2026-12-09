import * as THREE from 'three';

export interface FloorGeometrySpec {
  floorNumber: number;
  yCenter: number;
  height: number;
  width: number;
  depth: number;
  balconyProjection: number;
  isPenthouse: boolean;
}

export const PODIUM_HEIGHT = 4.2;
export const TOWER_BASE_Y = PODIUM_HEIGHT + 0.35;

export const FLOOR_GEOMETRIES: FloorGeometrySpec[] = (() => {
  const specs: FloorGeometrySpec[] = [];
  let cursorY = TOWER_BASE_Y;

  for (let floor = 1; floor <= 22; floor++) {
    const isSky = floor === 21;
    const isPh = floor === 22;
    const height = isPh ? 0.96 : isSky ? 0.84 : 0.7;
    // Slight sculptural step-back on sky/penthouse levels
    const width = isPh ? 7.6 : isSky ? 8.0 : 8.4;
    const depth = isPh ? 5.6 : isSky ? 6.0 : 6.3;
    const balconyProjection = isPh ? 0.95 : floor % 2 === 0 ? 0.72 : 0.62;

    specs.push({
      floorNumber: floor,
      yCenter: cursorY + height / 2,
      height,
      width,
      depth,
      balconyProjection,
      isPenthouse: isPh,
    });

    cursorY += height;
  }

  return specs;
})();

export const ROOF_BASE_Y =
  FLOOR_GEOMETRIES[FLOOR_GEOMETRIES.length - 1].yCenter +
  FLOOR_GEOMETRIES[FLOOR_GEOMETRIES.length - 1].height / 2;

export function getFloorY(floorNumber: number): number {
  return FLOOR_GEOMETRIES.find((f) => f.floorNumber === floorNumber)?.yCenter ?? 11;
}

export function createRoundedRectShape(width: number, depth: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hd = depth / 2;
  const r = Math.min(radius, hw, hd);

  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  return shape;
}

export function createRoundedBoxGeometry(
  width: number,
  height: number,
  depth: number,
  radius: number,
  bevel = 0.02
): THREE.ExtrudeGeometry {
  const shape = createRoundedRectShape(width, depth, radius);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.02, height - bevel * 2),
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 10,
  });
  geom.rotateX(Math.PI / 2);
  geom.center();
  return geom;
}

export function createBalconyRimGeometry(
  outerWidth: number,
  outerDepth: number,
  thickness: number,
  height: number,
  radius: number
): THREE.ExtrudeGeometry {
  const outer = createRoundedRectShape(outerWidth, outerDepth, radius);
  const inner = createRoundedRectShape(
    outerWidth - thickness * 2,
    outerDepth - thickness * 2,
    Math.max(0.1, radius - thickness)
  );
  outer.holes.push(inner);

  const geom = new THREE.ExtrudeGeometry(outer, {
    depth: height,
    bevelEnabled: false,
    curveSegments: 10,
  });
  geom.rotateX(Math.PI / 2);
  geom.center();
  return geom;
}
