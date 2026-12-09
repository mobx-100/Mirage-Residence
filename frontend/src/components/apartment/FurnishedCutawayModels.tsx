'use client';

import React from 'react';

export function PlantPot({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.12, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.08, 0.24, 10]} />
        <meshStandardMaterial color="#3A4756" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.3, 0]} castShadow>
        <sphereGeometry args={[0.16, 10, 8]} />
        <meshStandardMaterial color="#3F6B59" roughness={0.85} />
      </mesh>
      <mesh position={[0.06, 0.38, 0.04]} castShadow>
        <sphereGeometry args={[0.11, 8, 8]} />
        <meshStandardMaterial color="#4D7E69" roughness={0.85} />
      </mesh>
    </group>
  );
}

export function SofaLivingSet({
  position,
  rotationY = 0,
  muted = false,
}: {
  position: [number, number, number];
  rotationY?: number;
  muted?: boolean;
}) {
  const upholstery = muted ? '#A5B0BD' : '#EAEFF5';
  const accentPillow = muted ? '#7E8D9E' : '#4A7CA8';
  const rugColor = muted ? '#96A2B0' : '#D2DCE7';

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Area Rug */}
      <mesh position={[0, 0.015, 0.18]} receiveShadow>
        <boxGeometry args={[1.95, 0.02, 1.45]} />
        <meshStandardMaterial color={rugColor} roughness={0.95} />
      </mesh>

      {/* Main L-Sectional Sofa */}
      <group position={[0, 0, -0.25]}>
        {/* Base */}
        <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.58, 0.14, 0.56]} />
          <meshStandardMaterial color="#253447" roughness={0.7} />
        </mesh>
        {/* Seat Cushions */}
        <mesh position={[0, 0.18, 0.02]} castShadow>
          <boxGeometry args={[1.52, 0.1, 0.5]} />
          <meshStandardMaterial color={upholstery} roughness={0.85} />
        </mesh>
        {/* Chaise Extension */}
        <mesh position={[-0.52, 0.14, 0.45]} castShadow>
          <boxGeometry args={[0.5, 0.18, 0.45]} />
          <meshStandardMaterial color={upholstery} roughness={0.85} />
        </mesh>
        {/* Backrest */}
        <mesh position={[0, 0.3, -0.22]} castShadow>
          <boxGeometry args={[1.56, 0.28, 0.12]} />
          <meshStandardMaterial color={upholstery} roughness={0.82} />
        </mesh>
        {/* Accent Pillows */}
        <mesh position={[-0.54, 0.3, -0.1]} rotation={[0.2, 0.2, 0]} castShadow>
          <boxGeometry args={[0.18, 0.16, 0.07]} />
          <meshStandardMaterial color={accentPillow} roughness={0.85} />
        </mesh>
        <mesh position={[0.54, 0.3, -0.1]} rotation={[0.2, -0.2, 0]} castShadow>
          <boxGeometry args={[0.18, 0.16, 0.07]} />
          <meshStandardMaterial color={accentPillow} roughness={0.85} />
        </mesh>
      </group>

      {/* Marble Coffee Table */}
      <group position={[0.12, 0, 0.36]}>
        <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.72, 0.05, 0.44]} />
          <meshStandardMaterial color="#F1F5FA" roughness={0.28} metalness={0.08} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[0.58, 0.1, 0.32]} />
          <meshStandardMaterial color="#253447" roughness={0.6} />
        </mesh>
      </group>

      {/* Accent Lounge Chair */}
      <group position={[0.78, 0, 0.32]} rotation={[0, -0.8, 0]}>
        <mesh position={[0, 0.12, 0]} castShadow>
          <boxGeometry args={[0.38, 0.16, 0.38]} />
          <meshStandardMaterial color={accentPillow} roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.25, -0.14]} castShadow>
          <boxGeometry args={[0.38, 0.22, 0.1]} />
          <meshStandardMaterial color={accentPillow} roughness={0.8} />
        </mesh>
      </group>

      {/* Media Credenza */}
      <mesh position={[0.05, 0.12, 0.85]} castShadow>
        <boxGeometry args={[1.25, 0.22, 0.2]} />
        <meshStandardMaterial color="#1E2C3C" roughness={0.55} />
      </mesh>
    </group>
  );
}

export function DiningSet({
  position,
  rotationY = 0,
  muted = false,
}: {
  position: [number, number, number];
  rotationY?: number;
  muted?: boolean;
}) {
  const chairColor = muted ? '#92A0AF' : '#CED8E3';
  const chairPositions: Array<[number, number, number]> = [
    [-0.32, 0.28, 0],
    [0.0, 0.28, 0],
    [0.32, 0.28, 0],
    [-0.32, -0.28, Math.PI],
    [0.0, -0.28, Math.PI],
    [0.32, -0.28, Math.PI],
  ];

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Stone Dining Table */}
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.15, 0.05, 0.56]} />
        <meshStandardMaterial color="#F2F6FB" roughness={0.3} />
      </mesh>
      <mesh position={[-0.36, 0.14, 0]} castShadow>
        <boxGeometry args={[0.14, 0.26, 0.36]} />
        <meshStandardMaterial color="#253447" roughness={0.6} />
      </mesh>
      <mesh position={[0.36, 0.14, 0]} castShadow>
        <boxGeometry args={[0.14, 0.26, 0.36]} />
        <meshStandardMaterial color="#253447" roughness={0.6} />
      </mesh>

      {/* Centerpiece */}
      <mesh position={[0, 0.33, 0]}>
        <cylinderGeometry args={[0.08, 0.05, 0.05, 10]} />
        <meshStandardMaterial color="#4A86BA" roughness={0.35} metalness={0.5} />
      </mesh>

      {/* Dining Chairs */}
      {chairPositions.map(([cx, cz, rot], i) => (
        <group key={i} position={[cx, 0, cz]} rotation={[0, rot, 0]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <boxGeometry args={[0.18, 0.06, 0.18]} />
            <meshStandardMaterial color={chairColor} roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.27, 0.07]} castShadow>
            <boxGeometry args={[0.18, 0.2, 0.04]} />
            <meshStandardMaterial color={chairColor} roughness={0.75} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function KitchenModule({
  position,
  rotationY = 0,
  muted = false,
}: {
  position: [number, number, number];
  rotationY?: number;
  muted?: boolean;
}) {
  const cabinet = muted ? '#4B5765' : '#1E2D3F';
  const stone = muted ? '#C6CED8' : '#EFF4FA';

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Perimeter Counter & Tall Pantry */}
      <mesh position={[0, 0.24, -0.48]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.44, 0.34]} />
        <meshStandardMaterial color={cabinet} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.47, -0.48]} castShadow>
        <boxGeometry args={[1.62, 0.04, 0.36]} />
        <meshStandardMaterial color={stone} roughness={0.28} />
      </mesh>
      {/* Cooktop */}
      <mesh position={[0.18, 0.495, -0.48]}>
        <boxGeometry args={[0.42, 0.01, 0.24]} />
        <meshStandardMaterial color="#101822" roughness={0.2} />
      </mesh>

      {/* Waterfall Kitchen Island */}
      <mesh position={[0, 0.22, 0.18]} castShadow receiveShadow>
        <boxGeometry args={[1.28, 0.42, 0.46]} />
        <meshStandardMaterial color={stone} roughness={0.25} />
      </mesh>
      {/* Recessed Sink */}
      <mesh position={[-0.25, 0.435, 0.18]}>
        <boxGeometry args={[0.28, 0.02, 0.22]} />
        <meshStandardMaterial color="#8BA0B5" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* 3 Counter Barstools */}
      {[-0.38, 0, 0.38].map((bx, i) => (
        <group key={i} position={[bx, 0, 0.56]}>
          <mesh position={[0, 0.24, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.09, 0.05, 10]} />
            <meshStandardMaterial color="#4A7CA8" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.025, 0.04, 0.22, 8]} />
            <meshStandardMaterial color="#253447" roughness={0.4} metalness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function BedSuite({
  position,
  rotationY = 0,
  scale = 1,
  muted = false,
}: {
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
  muted?: boolean;
}) {
  const sheetColor = muted ? '#C6CED8' : '#F6F9FC';
  const throwColor = muted ? '#7F8C9B' : '#3A6690';
  const rugColor = muted ? '#9AA6B4' : '#DCE5F0';

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Bedroom Rug */}
      <mesh position={[0, 0.015, 0.1]} receiveShadow>
        <boxGeometry args={[1.42, 0.02, 1.32]} />
        <meshStandardMaterial color={rugColor} roughness={0.95} />
      </mesh>

      {/* Headboard Wall Panel */}
      <mesh position={[0, 0.34, -0.52]} castShadow>
        <boxGeometry args={[1.18, 0.58, 0.08]} />
        <meshStandardMaterial color="#213144" roughness={0.65} />
      </mesh>

      {/* Bed Base & Mattress */}
      <mesh position={[0, 0.1, -0.02]} castShadow>
        <boxGeometry args={[0.98, 0.16, 1.02]} />
        <meshStandardMaterial color="#2F4054" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.21, -0.02]} castShadow>
        <boxGeometry args={[0.92, 0.12, 0.96]} />
        <meshStandardMaterial color={sheetColor} roughness={0.88} />
      </mesh>
      {/* Duvet Throw */}
      <mesh position={[0, 0.23, 0.16]} castShadow>
        <boxGeometry args={[0.94, 0.1, 0.56]} />
        <meshStandardMaterial color={throwColor} roughness={0.85} />
      </mesh>

      {/* Pillows */}
      <mesh position={[-0.22, 0.29, -0.36]} castShadow>
        <boxGeometry args={[0.36, 0.08, 0.2]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
      </mesh>
      <mesh position={[0.22, 0.29, -0.36]} castShadow>
        <boxGeometry args={[0.36, 0.08, 0.2]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
      </mesh>

      {/* Nightstands + Warm Lamps */}
      {[-0.64, 0.64].map((nx, idx) => (
        <group key={idx} position={[nx, 0, -0.38]}>
          <mesh position={[0, 0.12, 0]} castShadow>
            <boxGeometry args={[0.22, 0.22, 0.22]} />
            <meshStandardMaterial color="#1E2C3C" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.29, 0]}>
            <cylinderGeometry args={[0.055, 0.075, 0.11, 10]} />
            <meshStandardMaterial
              color="#FFF6E5"
              emissive="#FFD59A"
              emissiveIntensity={muted ? 0.15 : 0.7}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function BathroomModule({
  position,
  rotationY = 0,
  includeTub = true,
}: {
  position: [number, number, number];
  rotationY?: number;
  includeTub?: boolean;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Floating Vanity */}
      <mesh position={[-0.36, 0.2, -0.32]} castShadow>
        <boxGeometry args={[0.7, 0.24, 0.26]} />
        <meshStandardMaterial color="#253447" roughness={0.5} />
      </mesh>
      <mesh position={[-0.36, 0.33, -0.32]}>
        <boxGeometry args={[0.72, 0.03, 0.28]} />
        <meshStandardMaterial color="#F2F6FA" roughness={0.25} />
      </mesh>

      {/* Freestanding Sculptural Tub or Walk-in Shower */}
      {includeTub ? (
        <group position={[0.38, 0.16, 0.16]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.22, 0.36, 6, 12]} />
            <meshStandardMaterial color="#F4F7FB" roughness={0.22} />
          </mesh>
        </group>
      ) : (
        <group position={[0.35, 0.28, 0.16]}>
          <mesh>
            <boxGeometry args={[0.52, 0.54, 0.52]} />
            <meshStandardMaterial color="#9EC7E6" transparent opacity={0.28} roughness={0.1} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export function OutdoorTerraceSet({
  position,
  rotationY = 0,
  includeDining = true,
}: {
  position: [number, number, number];
  rotationY?: number;
  includeDining?: boolean;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Lounge Armchairs & Side Table */}
      <mesh position={[-0.55, 0.12, 0]} castShadow>
        <boxGeometry args={[0.36, 0.18, 0.36]} />
        <meshStandardMaterial color="#E6ECF3" roughness={0.8} />
      </mesh>
      <mesh position={[-0.1, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.16, 12]} />
        <meshStandardMaterial color="#253447" roughness={0.5} />
      </mesh>
      <mesh position={[0.35, 0.12, 0]} castShadow>
        <boxGeometry args={[0.36, 0.18, 0.36]} />
        <meshStandardMaterial color="#E6ECF3" roughness={0.8} />
      </mesh>

      {includeDining && (
        <group position={[1.45, 0, 0]}>
          <mesh position={[0, 0.22, 0]} castShadow>
            <cylinderGeometry args={[0.26, 0.26, 0.04, 14]} />
            <meshStandardMaterial color="#EFF4F9" roughness={0.35} />
          </mesh>
          <mesh position={[-0.32, 0.14, 0]} castShadow>
            <boxGeometry args={[0.18, 0.22, 0.18]} />
            <meshStandardMaterial color="#4A7CA8" roughness={0.75} />
          </mesh>
          <mesh position={[0.32, 0.14, 0]} castShadow>
            <boxGeometry args={[0.18, 0.22, 0.18]} />
            <meshStandardMaterial color="#4A7CA8" roughness={0.75} />
          </mesh>
        </group>
      )}

      {/* Planter Box */}
      <PlantPot position={[-1.05, 0, 0.1]} scale={0.85} />
    </group>
  );
}
