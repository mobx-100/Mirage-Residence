'use client';

import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, ThreeEvent, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { ApartmentUnit } from '@/types/residence';
import { isWebGLAvailable } from '@/lib/webgl';
import {
  BathroomModule,
  BedSuite,
  DiningSet,
  KitchenModule,
  OutdoorTerraceSet,
  PlantPot,
  SofaLivingSet,
} from './FurnishedCutawayModels';

interface FloorCutaway3DProps {
  apartments: ApartmentUnit[];
  selectedApartmentId: string;
  hoveredApartmentId: string | null;
  onHoverApartment: (id: string | null) => void;
  onSelectApartment: (id: string) => void;
}

interface FurnishedWingSpec {
  center: [number, number];
  size: [number, number];
  balconies: Array<{ pos: [number, number]; size: [number, number]; terracePos: [number, number]; rot?: number; dining?: boolean }>;
  walls: Array<{ pos: [number, number]; size: [number, number]; exterior?: boolean }>;
  glassWalls: Array<{ pos: [number, number]; size: [number, number] }>;
  livingPos: [number, number];
  livingRot: number;
  diningPos: [number, number];
  diningRot: number;
  kitchenPos: [number, number];
  kitchenRot: number;
  beds: Array<{ pos: [number, number]; rot: number; scale?: number }>;
  baths: Array<{ pos: [number, number]; rot: number; tub?: boolean }>;
  plants: Array<[number, number]>;
  labelOffset: [number, number];
}

function getFurnishedWingSpecs(count: number): FurnishedWingSpec[] {
  if (count === 2) {
    // Sky / Penthouse Level: 2 large richly furnished East & West wings
    return [
      {
        center: [2.7, 0],
        size: [5.4, 6.4],
        balconies: [
          { pos: [2.7, 3.75], size: [5.2, 1.15], terracePos: [2.4, 3.75], rot: 0, dining: true },
          { pos: [5.95, 0], size: [1.15, 5.8], terracePos: [5.95, 0.2], rot: Math.PI / 2, dining: false },
        ],
        walls: [
          { pos: [2.7, -3.15], size: [5.4, 0.14], exterior: true },
          { pos: [0.05, 0], size: [0.14, 6.4], exterior: true },
          { pos: [2.2, 0.05], size: [0.1, 6.0] },
          { pos: [3.85, -0.35], size: [3.1, 0.1] },
          { pos: [3.85, 1.35], size: [3.1, 0.1] },
        ],
        glassWalls: [
          { pos: [2.7, 3.15], size: [5.4, 0.06] },
          { pos: [5.35, 0], size: [0.06, 6.4] },
        ],
        livingPos: [1.15, 1.75],
        livingRot: 0,
        diningPos: [1.15, -0.35],
        diningRot: 0,
        kitchenPos: [1.15, -2.2],
        kitchenRot: 0,
        beds: [
          { pos: [4.05, -1.75], rot: 0, scale: 1.05 },
          { pos: [4.05, 2.2], rot: Math.PI, scale: 0.92 },
        ],
        baths: [
          { pos: [3.85, 0.52], rot: 0, tub: true },
        ],
        plants: [
          [0.35, 2.75],
          [2.05, -2.75],
        ],
        labelOffset: [2.7, 0],
      },
      {
        center: [-2.85, 0],
        size: [4.9, 6.4],
        balconies: [
          { pos: [-2.85, -3.72], size: [4.7, 1.05], terracePos: [-2.9, -3.72], rot: 0, dining: true },
          { pos: [-5.85, 0], size: [1.05, 5.4], terracePos: [-5.85, 0], rot: Math.PI / 2, dining: false },
        ],
        walls: [
          { pos: [-2.85, 3.15], size: [4.9, 0.14], exterior: true },
          { pos: [-0.45, 0], size: [0.14, 6.4], exterior: true },
          { pos: [-2.35, 0.1], size: [0.1, 5.9] },
          { pos: [-3.85, 0.45], size: [2.8, 0.1] },
        ],
        glassWalls: [
          { pos: [-2.85, -3.15], size: [4.9, 0.06] },
          { pos: [-5.25, 0], size: [0.06, 6.4] },
        ],
        livingPos: [-1.4, -1.65],
        livingRot: Math.PI,
        diningPos: [-1.4, 0.35],
        diningRot: 0,
        kitchenPos: [-1.4, 2.2],
        kitchenRot: Math.PI,
        beds: [
          { pos: [-3.9, 1.8], rot: Math.PI, scale: 1.0 },
          { pos: [-3.9, -1.35], rot: 0, scale: 0.9 },
        ],
        baths: [{ pos: [-3.9, -0.1], rot: 0, tub: true }],
        plants: [
          [-0.7, -2.75],
          [-2.15, 2.7],
        ],
        labelOffset: [-2.85, 0],
      },
    ];
  }

  // Standard 3-apartment floor plate: A (SE Corner 3-Bed), B (West 2-Bed), C (NE Bay 4-Bed)
  return [
    {
      // Apartment A: 3 Bed Corner Residence
      center: [2.35, 1.75],
      size: [5.5, 3.3],
      balconies: [
        { pos: [2.35, 3.9], size: [5.1, 1.0], terracePos: [2.2, 3.9], rot: 0, dining: true },
        { pos: [5.6, 1.75], size: [1.0, 3.1], terracePos: [5.6, 1.75], rot: Math.PI / 2, dining: false },
      ],
      walls: [
        { pos: [2.35, 0.14], size: [5.5, 0.12], exterior: true },
        { pos: [-0.36, 1.75], size: [0.12, 3.3], exterior: true },
        { pos: [2.05, 1.75], size: [0.1, 3.1] },
        { pos: [3.6, 1.72], size: [2.9, 0.1] },
      ],
      glassWalls: [
        { pos: [2.35, 3.36], size: [5.5, 0.06] },
        { pos: [5.05, 1.75], size: [0.06, 3.3] },
      ],
      livingPos: [0.9, 2.15],
      livingRot: 0,
      diningPos: [0.85, 0.85],
      diningRot: 0,
      kitchenPos: [3.1, 0.88],
      kitchenRot: 0,
      beds: [
        { pos: [3.85, 2.52], rot: Math.PI, scale: 0.92 },
        { pos: [2.75, 2.52], rot: Math.PI, scale: 0.8 },
      ],
      baths: [{ pos: [4.45, 0.92], rot: 0, tub: true }],
      plants: [
        [0.05, 3.0],
        [4.75, 3.0],
      ],
      labelOffset: [2.35, 1.75],
    },
    {
      // Apartment B: 2 Bed Residence (West)
      center: [-3.1, 0],
      size: [4.0, 6.4],
      balconies: [
        { pos: [-5.62, 0], size: [1.05, 5.4], terracePos: [-5.62, 0], rot: Math.PI / 2, dining: true },
      ],
      walls: [
        { pos: [-3.1, -3.15], size: [4.0, 0.12], exterior: true },
        { pos: [-3.1, 3.15], size: [4.0, 0.12], exterior: true },
        { pos: [-1.15, 0], size: [0.12, 6.4], exterior: true },
        { pos: [-3.1, 0.25], size: [3.8, 0.1] },
        { pos: [-2.95, -1.45], size: [0.1, 3.0] },
      ],
      glassWalls: [{ pos: [-5.05, 0], size: [0.06, 6.4] }],
      livingPos: [-3.95, -1.75],
      livingRot: Math.PI / 2,
      diningPos: [-2.05, -1.65],
      diningRot: Math.PI / 2,
      kitchenPos: [-2.05, -0.4],
      kitchenRot: 0,
      beds: [
        { pos: [-4.05, 1.85], rot: Math.PI, scale: 0.96 },
        { pos: [-2.1, 1.9], rot: Math.PI, scale: 0.82 },
      ],
      baths: [{ pos: [-3.8, 0.85], rot: 0, tub: false }],
      plants: [
        [-4.75, -2.8],
        [-1.55, 2.75],
      ],
      labelOffset: [-3.1, 0],
    },
    {
      // Apartment C: 4 Bed Premium Residence (North-East)
      center: [2.35, -1.85],
      size: [5.5, 3.1],
      balconies: [
        { pos: [2.35, -3.9], size: [5.1, 1.0], terracePos: [2.2, -3.9], rot: Math.PI, dining: true },
        { pos: [5.6, -1.85], size: [1.0, 2.9], terracePos: [5.6, -1.85], rot: -Math.PI / 2, dining: false },
      ],
      walls: [
        { pos: [2.35, -0.34], size: [5.5, 0.12], exterior: true },
        { pos: [-0.36, -1.85], size: [0.12, 3.1], exterior: true },
        { pos: [2.05, -1.85], size: [0.1, 2.9] },
        { pos: [3.6, -1.8], size: [2.9, 0.1] },
      ],
      glassWalls: [
        { pos: [2.35, -3.36], size: [5.5, 0.06] },
        { pos: [5.05, -1.85], size: [0.06, 3.1] },
      ],
      livingPos: [0.9, -2.25],
      livingRot: Math.PI,
      diningPos: [0.85, -0.95],
      diningRot: 0,
      kitchenPos: [3.1, -0.98],
      kitchenRot: Math.PI,
      beds: [
        { pos: [3.9, -2.55], rot: 0, scale: 0.92 },
        { pos: [2.75, -2.55], rot: 0, scale: 0.8 },
      ],
      baths: [{ pos: [4.45, -1.02], rot: 0, tub: true }],
      plants: [
        [0.05, -3.05],
        [4.75, -3.0],
      ],
      labelOffset: [2.35, -1.85],
    },
  ];
}

function WingLabelSprite({
  position,
  text,
  isSelected,
  isAvailable,
}: {
  position: [number, number, number];
  text: string;
  isSelected: boolean;
  isAvailable: boolean;
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const bg = isSelected ? '#0C1625' : isAvailable ? '#F8FAFD' : '#D7E0EA';
      const border = isSelected ? '#5C98CC' : isAvailable ? '#BAC7D6' : '#94A3B8';
      const fg = isSelected ? '#F8FAFD' : isAvailable ? '#0C1625' : '#566579';

      ctx.fillStyle = bg;
      ctx.fillRect(12, 12, canvas.width - 24, canvas.height - 24);
      ctx.lineWidth = 3;
      ctx.strokeStyle = border;
      ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

      ctx.fillStyle = fg;
      ctx.font = '600 24px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text.toUpperCase(), canvas.width / 2, canvas.height / 2);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [text, isSelected, isAvailable]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return (
    <sprite position={position} scale={[2.35, 0.44, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function FurnishedWing({
  apartment,
  spec,
  isSelected,
  isHovered,
  onHover,
  onSelect,
}: {
  apartment: ApartmentUnit;
  spec: FurnishedWingSpec;
  isSelected: boolean;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}) {
  const floorMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const pointerDown = useRef<{ x: number; y: number } | null>(null);
  const isAvailable = apartment.status === 'Available';

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (floorMatRef.current) {
      const targetColor = new THREE.Color(
        isSelected
          ? isAvailable
            ? '#DCE8F5'
            : '#9EA8B5'
          : isHovered
          ? isAvailable
            ? '#E7F0F9'
            : '#AEB8C5'
          : isAvailable
          ? '#EEF3F8'
          : '#A9B3BF'
      );
      floorMatRef.current.color.lerp(targetColor, dt * 8);
      const targetEmissive = isSelected ? 0.22 : isHovered ? 0.12 : 0.02;
      floorMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        floorMatRef.current.emissiveIntensity,
        targetEmissive,
        dt * 8
      );
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    onHover(apartment.id);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    onHover(null);
  };

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    pointerDown.current = { x: e.clientX, y: e.clientY };
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (pointerDown.current) {
      const dx = e.clientX - pointerDown.current.x;
      const dy = e.clientY - pointerDown.current.y;
      if (Math.hypot(dx, dy) > 6) return;
    }
    onSelect(apartment.id);
  };

  return (
    <group
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
    >
      {/* Interior Honed Stone & Nordic Oak Floor Slab */}
      <mesh position={[spec.center[0], 0.12, spec.center[1]]} receiveShadow>
        <boxGeometry args={[spec.size[0], 0.12, spec.size[1]]} />
        <meshStandardMaterial
          ref={floorMatRef}
          color={isAvailable ? '#EEF3F8' : '#A9B3BF'}
          emissive={isAvailable ? '#4A86BA' : '#536273'}
          emissiveIntensity={0.03}
          roughness={0.58}
        />
      </mesh>

      {/* Furnished Cantilevered Balconies */}
      {spec.balconies.map((b, idx) => (
        <group key={idx}>
          <mesh position={[b.pos[0], 0.08, b.pos[1]]} receiveShadow>
            <boxGeometry args={[b.size[0], 0.1, b.size[1]]} />
            <meshStandardMaterial color="#D9E2EC" roughness={0.68} />
          </mesh>
          {/* Glass Parapet */}
          <mesh position={[b.pos[0], 0.34, b.pos[1]]}>
            <boxGeometry args={[b.size[0] - 0.06, 0.4, b.size[1] - 0.06]} />
            <meshStandardMaterial color="#6AA4D4" transparent opacity={0.18} roughness={0.1} />
          </mesh>
          <group position={[b.terracePos[0], 0.14, b.terracePos[1]]}>
            <OutdoorTerraceSet
              position={[0, 0, 0]}
              rotationY={b.rot ?? 0}
              includeDining={Boolean(b.dining)}
            />
          </group>
        </group>
      ))}

      {/* Cutaway Interior & Exterior Partition Walls */}
      {spec.walls.map((w, idx) => (
        <mesh key={idx} position={[w.pos[0], 0.5, w.pos[1]]} castShadow receiveShadow>
          <boxGeometry args={[w.size[0], 0.72, w.size[1]]} />
          <meshStandardMaterial
            color={w.exterior ? '#132030' : isSelected ? '#27384D' : '#CBD6E2'}
            roughness={0.55}
          />
        </mesh>
      ))}

      {/* Floor-to-Ceiling Sliding Glass Curtain Walls */}
      {spec.glassWalls.map((g, idx) => (
        <mesh key={idx} position={[g.pos[0], 0.48, g.pos[1]]}>
          <boxGeometry args={[g.size[0], 0.68, g.size[1]]} />
          <meshStandardMaterial color="#7CB5E3" transparent opacity={0.34} roughness={0.1} />
        </mesh>
      ))}

      {/* Fully Furnished Interior Suites */}
      <group position={[0, 0.18, 0]}>
        <SofaLivingSet
          position={[spec.livingPos[0], 0, spec.livingPos[1]]}
          rotationY={spec.livingRot}
          muted={!isAvailable}
        />
        <DiningSet
          position={[spec.diningPos[0], 0, spec.diningPos[1]]}
          rotationY={spec.diningRot}
          muted={!isAvailable}
        />
        <KitchenModule
          position={[spec.kitchenPos[0], 0, spec.kitchenPos[1]]}
          rotationY={spec.kitchenRot}
          muted={!isAvailable}
        />
        {spec.beds.map((bed, idx) => (
          <BedSuite
            key={idx}
            position={[bed.pos[0], 0, bed.pos[1]]}
            rotationY={bed.rot}
            scale={bed.scale ?? 1}
            muted={!isAvailable}
          />
        ))}
        {spec.baths.map((bath, idx) => (
          <BathroomModule
            key={idx}
            position={[bath.pos[0], 0, bath.pos[1]]}
            rotationY={bath.rot}
            includeTub={bath.tub ?? true}
          />
        ))}
        {spec.plants.map(([px, pz], idx) => (
          <PlantPot key={idx} position={[px, 0, pz]} scale={0.85} />
        ))}
      </group>

      {/* Highlight Boundary Frame on Hover or Select */}
      {(isSelected || isHovered) && (
        <mesh position={[spec.center[0], 0.56, spec.center[1]]}>
          <boxGeometry args={[spec.size[0] + 0.18, 0.88, spec.size[1] + 0.18]} />
          <meshBasicMaterial
            color={isAvailable ? '#5C98CC' : '#7B8CA1'}
            wireframe
            transparent
            opacity={isSelected ? 0.9 : 0.58}
          />
        </mesh>
      )}

      {/* Unit Identification Tag (WebGL Sprite — avoids nested ReactDOM roots) */}
      <WingLabelSprite
        position={[spec.labelOffset[0], 1.28, spec.labelOffset[1]]}
        text={`${apartment.unitCode} · ${apartment.bedrooms}BD · ${apartment.status}`}
        isSelected={isSelected}
        isAvailable={isAvailable}
      />
    </group>
  );
}

function CutawayScene({
  apartments,
  selectedApartmentId,
  hoveredApartmentId,
  onHoverApartment,
  onSelectApartment,
}: FloorCutaway3DProps) {
  const specs = getFurnishedWingSpecs(apartments.length);

  return (
    <>
      <color attach="background" args={['#E6EEF6']} />
      <hemisphereLight args={['#F5F9FF', '#4C5E73', 0.98]} />
      <directionalLight
        position={[10, 15, 9]}
        intensity={1.65}
        color="#FFF9EF"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-9, 10, -8]} intensity={0.55} color="#8FC0EA" />

      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minDistance={8}
        maxDistance={21}
        minPolarAngle={0.22}
        maxPolarAngle={Math.PI / 2 - 0.16}
      />

      <group>
        {/* Main Structural Concrete Sub-Slab */}
        <mesh position={[0, -0.02, 0]} receiveShadow>
          <boxGeometry args={[12.8, 0.16, 9.4]} />
          <meshStandardMaterial color="#C8D4E2" roughness={0.8} />
        </mesh>

        {/* Central Elevator & Atrium Circulation Core */}
        <group position={[-0.75, 0, 0]}>
          <mesh position={[0, 0.14, 0]} receiveShadow>
            <boxGeometry args={[1.15, 0.16, 4.8]} />
            <meshStandardMaterial color="#1E2C3E" roughness={0.7} />
          </mesh>
          {/* Twin Elevator Shafts */}
          <mesh position={[-0.1, 0.54, -1.1]} castShadow>
            <boxGeometry args={[0.72, 0.82, 0.9]} />
            <meshStandardMaterial color="#111C2A" roughness={0.55} />
          </mesh>
          <mesh position={[-0.1, 0.54, 1.1]} castShadow>
            <boxGeometry args={[0.72, 0.82, 0.9]} />
            <meshStandardMaterial color="#111C2A" roughness={0.55} />
          </mesh>
          {/* Stairwell Steps & Azure Lobby Feature Wall */}
          <mesh position={[0.42, 0.52, 0]}>
            <boxGeometry args={[0.1, 0.72, 1.5]} />
            <meshStandardMaterial
              color="#4A86BA"
              emissive="#4A86BA"
              emissiveIntensity={0.25}
              roughness={0.35}
              metalness={0.65}
            />
          </mesh>
          <PlantPot position={[0.25, 0.22, -2.05]} scale={0.7} />
        </group>

        {/* Furnished Apartment Wings */}
        {apartments.map((apt, idx) => {
          const spec = specs[idx];
          if (!spec) return null;
          return (
            <FurnishedWing
              key={apt.id}
              apartment={apt}
              spec={spec}
              isSelected={selectedApartmentId === apt.id}
              isHovered={hoveredApartmentId === apt.id}
              onHover={onHoverApartment}
              onSelect={onSelectApartment}
            />
          );
        })}
      </group>
    </>
  );
}

export function FloorCutaway3D(props: FloorCutaway3DProps) {
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    setWebglOk(isWebGLAvailable());
  }, []);

  if (!webglOk) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-porcelain-200 p-8 text-center">
        <p className="font-serif text-2xl text-navy-900 mb-2">3D Cutaway Unavailable</p>
        <p className="text-xs text-coolgrey-500 max-w-sm">
          Use the residence cards alongside to inspect specifications and open the interactive floor
          plan.
        </p>
      </div>
    );
  }

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0.5, 11.4, 10.6], fov: 38 }}
      gl={{ antialias: true }}
    >
      <Suspense fallback={null}>
        <CutawayScene {...props} />
      </Suspense>
    </Canvas>
  );
}
