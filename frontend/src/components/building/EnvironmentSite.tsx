'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { TimeOfDay } from '@/types/residence';
import { createRoundedBoxGeometry, PODIUM_HEIGHT } from './towerConfig';

function PalmTree({
  position,
  scale = 1,
  timeOfDay,
}: {
  position: [number, number, number];
  scale?: number;
  timeOfDay: TimeOfDay;
}) {
  const frondAngles = [0, 1.05, 2.1, 3.15, 4.2, 5.25];
  const leafColor =
    timeOfDay === 'night' ? '#233A3E' : timeOfDay === 'sunset' ? '#3B5249' : '#3C6255';
  const trunkColor = timeOfDay === 'night' ? '#3E4854' : '#6A655E';

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.45, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.13, 2.9, 7]} />
        <meshStandardMaterial color={trunkColor} roughness={0.9} />
      </mesh>
      <group position={[0, 2.85, 0]}>
        {frondAngles.map((angle, idx) => (
          <group key={idx} rotation={[0, angle, 0]}>
            <mesh position={[0.45, 0.08, 0]} rotation={[0, 0, -0.38]} castShadow>
              <boxGeometry args={[0.95, 0.04, 0.24]} />
              <meshStandardMaterial color={leafColor} roughness={0.82} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export function EnvironmentSite({ timeOfDay }: { timeOfDay: TimeOfDay }) {
  const podiumMainGeom = useMemo(() => createRoundedBoxGeometry(13.6, 2.8, 10.6, 0.9, 0.05), []);
  const podiumBaseGeom = useMemo(() => createRoundedBoxGeometry(14.2, 1.25, 11.2, 0.8, 0.04), []);
  const podiumDeckGeom = useMemo(() => createRoundedBoxGeometry(13.9, 0.28, 10.9, 0.9, 0.03), []);

  const waterMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const lobbyGlowRef = useRef<THREE.MeshStandardMaterial>(null);
  const poolGlowRef = useRef<THREE.MeshStandardMaterial>(null);

  useEffect(() => {
    return () => {
      podiumMainGeom.dispose();
      podiumBaseGeom.dispose();
      podiumDeckGeom.dispose();
    };
  }, [podiumMainGeom, podiumBaseGeom, podiumDeckGeom]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (waterMatRef.current) {
      const targetWater = new THREE.Color(
        timeOfDay === 'day' ? '#26618C' : timeOfDay === 'sunset' ? '#234263' : '#0B1E32'
      );
      waterMatRef.current.color.lerp(targetWater, dt * 4);
    }
    if (lobbyGlowRef.current) {
      const targetIntensity = timeOfDay === 'night' ? 1.45 : timeOfDay === 'sunset' ? 0.85 : 0.25;
      lobbyGlowRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        lobbyGlowRef.current.emissiveIntensity,
        targetIntensity,
        dt * 4
      );
    }
    if (poolGlowRef.current) {
      const targetPoolEmissive = timeOfDay === 'night' ? 0.95 : timeOfDay === 'sunset' ? 0.35 : 0.08;
      poolGlowRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        poolGlowRef.current.emissiveIntensity,
        targetPoolEmissive,
        dt * 4
      );
    }
  });

  const louverPositions = useMemo(() => {
    const arr: number[] = [];
    for (let x = -5.2; x <= 5.2; x += 0.36) {
      arr.push(x);
    }
    return arr;
  }, []);

  const palmCoords: Array<{ pos: [number, number, number]; scale: number }> = [
    { pos: [-8.4, 0, 6.8], scale: 1.15 },
    { pos: [-5.6, 0, 7.6], scale: 1.05 },
    { pos: [6.4, 0, 7.2], scale: 1.12 },
    { pos: [8.8, 0, 5.4], scale: 0.95 },
    { pos: [-9.2, 0, -4.8], scale: 1.0 },
    { pos: [8.5, 0, -5.6], scale: 1.1 },
    { pos: [-5.3, PODIUM_HEIGHT, 3.9], scale: 0.62 },
    { pos: [5.3, PODIUM_HEIGHT, 3.8], scale: 0.58 },
    { pos: [-5.2, PODIUM_HEIGHT, -3.7], scale: 0.6 },
  ];

  const distantBuildings: Array<{ pos: [number, number, number]; size: [number, number, number] }> = [
    { pos: [-28, 5, -24], size: [6, 10, 5] },
    { pos: [-19, 7, -28], size: [5.5, 14, 5.5] },
    { pos: [-34, 4, -12], size: [5, 8, 6] },
    { pos: [26, 6, -26], size: [6, 12, 5] },
    { pos: [33, 4.5, -18], size: [5, 9, 5] },
  ];

  return (
    <group>
      {/* Coastal Site Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[180, 180]} />
        <meshStandardMaterial
          color={timeOfDay === 'night' ? '#131D2B' : '#D5DFE9'}
          roughness={0.92}
          metalness={0.04}
        />
      </mesh>

      {/* Architectural Waterfront Promenade & Driveway Plaza */}
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <boxGeometry args={[26, 0.06, 22]} />
        <meshStandardMaterial
          color={timeOfDay === 'night' ? '#1D2A3D' : '#E3EBF3'}
          roughness={0.84}
        />
      </mesh>

      {/* Slate Motor Court Roadway */}
      <mesh position={[0, 0.055, 8.6]} receiveShadow>
        <boxGeometry args={[28, 0.03, 3.2]} />
        <meshStandardMaterial color="#1F2B3B" roughness={0.74} />
      </mesh>

      {/* Biscayne Bay Water Plane */}
      <mesh position={[28, -0.01, -4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[48, 120]} />
        <meshStandardMaterial
          ref={waterMatRef}
          color="#234263"
          roughness={0.14}
          metalness={0.68}
        />
      </mesh>
      <mesh position={[4.1, 0.06, -4]} receiveShadow>
        <boxGeometry args={[0.35, 0.14, 48]} />
        <meshStandardMaterial color="#4A78A0" roughness={0.42} metalness={0.55} />
      </mesh>

      {/* 4-Level Architectural Podium */}
      <group>
        {/* Ground Lobby Glazed Base */}
        <mesh geometry={podiumBaseGeom} position={[0, 0.65, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#182C40" roughness={0.2} metalness={0.7} />
        </mesh>
        {/* Lobby Interior Glow Band */}
        <mesh position={[0, 0.62, 0]}>
          <boxGeometry args={[12.8, 0.72, 9.8]} />
          <meshStandardMaterial
            ref={lobbyGlowRef}
            color="#CFE8FF"
            emissive="#7CC2FF"
            emissiveIntensity={0.6}
            roughness={0.4}
          />
        </mesh>
        {/* Entry Canopy Porte-Cochère */}
        <mesh position={[0, 1.32, 6.2]} castShadow>
          <boxGeometry args={[6.4, 0.14, 2.2]} />
          <meshStandardMaterial color="#E6EEF6" roughness={0.42} />
        </mesh>
        {/* Upper Podium Cool Architectural Concrete Mass */}
        <mesh geometry={podiumMainGeom} position={[0, 2.65, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#E2E9F2" roughness={0.58} metalness={0.08} />
        </mesh>
        {/* Podium Vertical Brushed Steel-Blue Louver Screen */}
        {louverPositions.map((x, idx) => (
          <React.Fragment key={idx}>
            <mesh position={[x, 2.65, 5.34]} castShadow>
              <boxGeometry args={[0.08, 1.9, 0.12]} />
              <meshStandardMaterial color="#3A5F85" roughness={0.35} metalness={0.72} />
            </mesh>
            <mesh position={[x, 2.65, -5.34]}>
              <boxGeometry args={[0.08, 1.9, 0.12]} />
              <meshStandardMaterial color="#3A5F85" roughness={0.35} metalness={0.72} />
            </mesh>
          </React.Fragment>
        ))}

        {/* Podium Amenity Deck Cap */}
        <mesh geometry={podiumDeckGeom} position={[0, PODIUM_HEIGHT - 0.14, 0]} receiveShadow>
          <meshStandardMaterial color="#EBF1F7" roughness={0.54} />
        </mesh>

        {/* Podium Infinity Pool Deck (Underlit Azure Glow at Night) */}
        <mesh position={[4.6, PODIUM_HEIGHT + 0.02, 1.5]} receiveShadow>
          <boxGeometry args={[2.4, 0.06, 5.2]} />
          <meshStandardMaterial
            ref={poolGlowRef}
            color="#3586B8"
            emissive="#47A9E6"
            emissiveIntensity={0.3}
            roughness={0.12}
            metalness={0.48}
          />
        </mesh>
        {/* Podium Amenity Glass Pavilion */}
        <mesh position={[0, PODIUM_HEIGHT + 0.22, 0]} castShadow>
          <boxGeometry args={[7.4, 0.45, 5.2]} />
          <meshStandardMaterial color="#1A3248" roughness={0.18} metalness={0.68} />
        </mesh>
      </group>

      {/* Landscaped Palm Trees */}
      {palmCoords.map((palm, idx) => (
        <PalmTree key={idx} position={palm.pos} scale={palm.scale} timeOfDay={timeOfDay} />
      ))}

      {/* Distant Context Massing */}
      {distantBuildings.map((b, idx) => (
        <mesh key={idx} position={b.pos}>
          <boxGeometry args={b.size} />
          <meshStandardMaterial
            color={timeOfDay === 'night' ? '#142032' : '#B9C7D8'}
            roughness={0.92}
          />
        </mesh>
      ))}
    </group>
  );
}
