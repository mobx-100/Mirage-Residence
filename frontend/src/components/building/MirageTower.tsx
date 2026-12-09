'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import type { TimeOfDay } from '@/types/residence';
import {
  createBalconyRimGeometry,
  createRoundedBoxGeometry,
  FLOOR_GEOMETRIES,
  FloorGeometrySpec,
  getFloorY,
  ROOF_BASE_Y,
} from './towerConfig';
import { EnvironmentSite } from './EnvironmentSite';

export type TowerMode = 'hero' | 'explorer';

interface MirageTowerProps {
  mode: TowerMode;
  timeOfDay: TimeOfDay;
  selectedFloor: number | null;
  hoveredFloor: number | null;
  onHoverFloor?: (floorNumber: number | null) => void;
  onSelectFloor?: (floorNumber: number) => void;
}

interface FloorMeshProps {
  spec: FloorGeometrySpec;
  timeOfDay: TimeOfDay;
  isSelected: boolean;
  isHovered: boolean;
  hasSelection: boolean;
  sharedGeoms: {
    slab: THREE.ExtrudeGeometry;
    glass: THREE.ExtrudeGeometry;
    rail: THREE.ExtrudeGeometry;
    soffit: THREE.ExtrudeGeometry;
  };
  onHoverFloor?: (floorNumber: number | null) => void;
  onSelectFloor?: (floorNumber: number) => void;
}

function FloorMesh({
  spec,
  timeOfDay,
  isSelected,
  isHovered,
  hasSelection,
  sharedGeoms,
  onHoverFloor,
  onSelectFloor,
}: FloorMeshProps) {
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const glassMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const slabMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const railMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const dimFactor = hasSelection && !isSelected && !isHovered ? 0.36 : 1;

  // Base ambient interior glow varies naturally by TimeOfDay + alternating occupancy
  const ambientNightGlow = spec.floorNumber % 3 === 0 ? 0.55 : spec.floorNumber % 2 === 0 ? 0.95 : 0.72;
  const baseEmissive =
    timeOfDay === 'night' ? ambientNightGlow : timeOfDay === 'sunset' ? 0.42 : 0.1;

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (glassMatRef.current) {
      const targetEmissive = isSelected
        ? 1.95
        : isHovered
        ? 1.35
        : hasSelection
        ? baseEmissive * 0.25
        : baseEmissive;

      glassMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        glassMatRef.current.emissiveIntensity,
        targetEmissive,
        dt * 7
      );

      const targetEmissiveColor = new THREE.Color(
        isSelected
          ? '#82C8FF'
          : isHovered
          ? '#64B2F5'
          : timeOfDay === 'sunset'
          ? '#F6B882'
          : timeOfDay === 'night'
          ? spec.floorNumber % 2 === 0
            ? '#7DC4FF'
            : '#D9EBFF'
          : '#4E82B4'
      );
      glassMatRef.current.emissive.lerp(targetEmissiveColor, dt * 6);
    }

    if (slabMatRef.current) {
      const targetColor = new THREE.Color(
        isSelected
          ? '#FFFFFF'
          : isHovered
          ? '#EEF5FC'
          : hasSelection
          ? '#8D9BAE'
          : timeOfDay === 'night'
          ? '#CBD7E6'
          : '#EBF0F6'
      );
      slabMatRef.current.color.lerp(targetColor, dt * 7);
    }

    if (railMatRef.current) {
      const targetEmissive = isSelected
        ? 1.35
        : isHovered
        ? 0.85
        : timeOfDay === 'night'
        ? 0.28
        : 0.06;
      railMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        railMatRef.current.emissiveIntensity,
        targetEmissive,
        dt * 7
      );
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    onHoverFloor?.(spec.floorNumber);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    onHoverFloor?.(null);
  };

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    pointerDownPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (pointerDownPos.current) {
      const dx = e.clientX - pointerDownPos.current.x;
      const dy = e.clientY - pointerDownPos.current.y;
      if (Math.hypot(dx, dy) > 6) return;
    }
    onSelectFloor?.(spec.floorNumber);
  };

  const mullionX = [-spec.width * 0.36, 0, spec.width * 0.36];
  const mullionZ = [-spec.depth * 0.34, spec.depth * 0.34];

  return (
    <group
      position={[0, spec.yCenter, 0]}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
    >
      {/* Cantilevered Concrete Floor Slab */}
      <mesh
        geometry={sharedGeoms.slab}
        position={[0, -spec.height / 2 + 0.07, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          ref={slabMatRef}
          color="#EBF0F6"
          roughness={0.5}
          metalness={0.08}
        />
      </mesh>

      {/* Floor-to-Ceiling Architectural Curtain Glass */}
      <mesh geometry={sharedGeoms.glass} position={[0, 0.02, 0]} castShadow>
        <meshStandardMaterial
          ref={glassMatRef}
          color={isSelected ? '#A6D7FF' : hasSelection ? '#17273A' : '#234463'}
          emissive="#7DC4FF"
          emissiveIntensity={baseEmissive}
          roughness={0.12}
          metalness={0.8 * dimFactor}
        />
      </mesh>

      {/* Balcony Glass Parapet */}
      <mesh geometry={sharedGeoms.rail} position={[0, -spec.height / 2 + 0.24, 0]}>
        <meshStandardMaterial
          color="#7FB2DC"
          transparent
          opacity={isSelected ? 0.68 : hasSelection ? 0.24 : 0.44}
          roughness={0.12}
          metalness={0.55}
        />
      </mesh>

      {/* Anodized Steel-Blue Balcony Rim & Architectural Light Strip */}
      <mesh geometry={sharedGeoms.soffit} position={[0, -spec.height / 2 + 0.36, 0]}>
        <meshStandardMaterial
          ref={railMatRef}
          color={isSelected ? '#9ED4FF' : '#4C78A4'}
          emissive="#5CB3FF"
          emissiveIntensity={isSelected ? 1.35 : 0.1}
          roughness={0.28}
          metalness={0.78}
        />
      </mesh>

      {/* Deep Navy Structural Mullions */}
      {mullionX.map((mx, xi) =>
        mullionZ.map((mz, zi) => (
          <mesh key={`${xi}-${zi}`} position={[mx, 0.02, mz]}>
            <boxGeometry args={[0.1, spec.height - 0.14, 0.1]} />
            <meshStandardMaterial color="#182738" roughness={0.45} metalness={0.55} />
          </mesh>
        ))
      )}

      {/* Selection Architectural Halo Rim */}
      {isSelected && (
        <mesh position={[0, 0, 0]}>
          <boxGeometry
            args={[
              spec.width + spec.balconyProjection * 2 + 0.2,
              spec.height * 0.88,
              spec.depth + spec.balconyProjection * 2 + 0.2,
            ]}
          />
          <meshBasicMaterial color="#8EC1EA" wireframe transparent opacity={0.42} />
        </mesh>
      )}
    </group>
  );
}

function RooftopCrown({ timeOfDay }: { timeOfDay: TimeOfDay }) {
  const canopyGeom = useMemo(() => createRoundedBoxGeometry(9.4, 0.24, 7.2, 1.1, 0.03), []);
  const coreGeom = useMemo(() => createRoundedBoxGeometry(4.6, 1.15, 3.4, 0.4, 0.03), []);

  useEffect(() => {
    return () => {
      canopyGeom.dispose();
      coreGeom.dispose();
    };
  }, [canopyGeom, coreGeom]);

  return (
    <group position={[0, ROOF_BASE_Y, 0]}>
      <mesh geometry={coreGeom} position={[0, 0.56, -0.2]} castShadow>
        <meshStandardMaterial color="#D6E0EB" roughness={0.55} />
      </mesh>
      <mesh geometry={canopyGeom} position={[0, 1.18, 0]} castShadow>
        <meshStandardMaterial color="#EEF3F8" roughness={0.42} />
      </mesh>
      {/* Illuminated Azure Rooftop Crown Ring */}
      <mesh position={[0, 1.04, 0]}>
        <boxGeometry args={[8.4, 0.06, 6.2]} />
        <meshStandardMaterial
          color="#7CC2FF"
          emissive="#58B0FA"
          emissiveIntensity={timeOfDay === 'night' ? 1.55 : timeOfDay === 'sunset' ? 0.95 : 0.35}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

function AtmosphereLighting({ timeOfDay }: { timeOfDay: TimeOfDay }) {
  const { scene } = useThree();
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const fillRef = useRef<THREE.DirectionalLight>(null);

  const presets = useMemo(
    () => ({
      day: {
        bg: new THREE.Color('#C9DCF0'),
        fog: new THREE.Color('#D5E5F4'),
        hemiSky: new THREE.Color('#E8F3FF'),
        hemiGround: new THREE.Color('#5A6D82'),
        hemiIntensity: 1.18,
        sunColor: new THREE.Color('#FFFDF6'),
        sunIntensity: 2.05,
        sunPos: new THREE.Vector3(26, 38, 22),
        fillColor: new THREE.Color('#A8CCF0'),
        fillIntensity: 0.72,
      },
      sunset: {
        bg: new THREE.Color('#1B263F'),
        fog: new THREE.Color('#2E3854'),
        hemiSky: new THREE.Color('#8BA4D0'),
        hemiGround: new THREE.Color('#2B2738'),
        hemiIntensity: 0.85,
        sunColor: new THREE.Color('#FFAD70'),
        sunIntensity: 1.95,
        sunPos: new THREE.Vector3(-26, 11, 20),
        fillColor: new THREE.Color('#7098C8'),
        fillIntensity: 0.62,
      },
      night: {
        bg: new THREE.Color('#070F1C'),
        fog: new THREE.Color('#0B1628'),
        hemiSky: new THREE.Color('#345782'),
        hemiGround: new THREE.Color('#0A111D'),
        hemiIntensity: 0.62,
        sunColor: new THREE.Color('#8AC0F5'),
        sunIntensity: 0.95,
        sunPos: new THREE.Vector3(-18, 28, -16),
        fillColor: new THREE.Color('#3A689C'),
        fillIntensity: 0.45,
      },
    }),
    []
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05) * 3.8;
    const p = presets[timeOfDay];

    if (scene.background instanceof THREE.Color) {
      scene.background.lerp(p.bg, dt);
    }
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.lerp(p.fog, dt);
    }
    if (hemiRef.current) {
      hemiRef.current.color.lerp(p.hemiSky, dt);
      hemiRef.current.groundColor.lerp(p.hemiGround, dt);
      hemiRef.current.intensity = THREE.MathUtils.lerp(hemiRef.current.intensity, p.hemiIntensity, dt);
    }
    if (sunRef.current) {
      sunRef.current.color.lerp(p.sunColor, dt);
      sunRef.current.intensity = THREE.MathUtils.lerp(sunRef.current.intensity, p.sunIntensity, dt);
      sunRef.current.position.lerp(p.sunPos, dt);
    }
    if (fillRef.current) {
      fillRef.current.color.lerp(p.fillColor, dt);
      fillRef.current.intensity = THREE.MathUtils.lerp(fillRef.current.intensity, p.fillIntensity, dt);
    }
  });

  return (
    <>
      <color attach="background" args={['#1B263F']} />
      <fog attach="fog" args={['#2E3854', 44, 120]} />
      <hemisphereLight ref={hemiRef} args={['#8BA4D0', '#2B2738', 0.85]} />
      <directionalLight
        ref={sunRef}
        position={[-26, 11, 20]}
        intensity={1.95}
        color="#FFAD70"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={5}
        shadow-camera-far={95}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={32}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0005}
      />
      <directionalLight ref={fillRef} position={[20, 16, -18]} intensity={0.62} color="#7098C8" />
    </>
  );
}

function CameraController({
  mode,
  selectedFloor,
}: {
  mode: TowerMode;
  selectedFloor: number | null;
}) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const isUserInteracting = useRef(false);
  const lastTargetFloor = useRef<number | null>(null);
  const lastMode = useRef<TowerMode>(mode);

  const desiredTarget = useRef(new THREE.Vector3(0, 10.2, 0));
  const desiredCamPos = useRef(new THREE.Vector3(20, 12.8, 23));
  const shouldMoveCamera = useRef(false);

  useEffect(() => {
    if (mode === 'hero') {
      if (selectedFloor !== null) {
        const floorY = getFloorY(selectedFloor);
        desiredTarget.current.set(0, floorY, 0);
        shouldMoveCamera.current = false;
      } else {
        desiredTarget.current.set(0, 10.2, 0);
        desiredCamPos.current.set(20, 12.8, 23);
        shouldMoveCamera.current = lastMode.current !== 'hero';
      }
    } else {
      const targetFloor = selectedFloor ?? 14;
      const floorY = getFloorY(targetFloor);
      desiredTarget.current.set(0, floorY, 0);

      if (lastTargetFloor.current !== targetFloor || lastMode.current !== mode) {
        const offset = camera.position
          .clone()
          .sub(controlsRef.current?.target ?? new THREE.Vector3(0, floorY, 0));
        const horiz = new THREE.Vector2(offset.x, offset.z);
        const angle = horiz.length() > 0.5 ? Math.atan2(offset.x, offset.z) : 0.72;
        const radius = 17.5;
        desiredCamPos.current.set(
          Math.sin(angle) * radius,
          Math.max(4.5, floorY + 2.1),
          Math.cos(angle) * radius
        );
        shouldMoveCamera.current = true;
      }
      lastTargetFloor.current = targetFloor;
    }
    lastMode.current = mode;
  }, [mode, selectedFloor, camera]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const controls = controlsRef.current;
    if (!controls) return;

    controls.target.lerp(desiredTarget.current, dt * 4.2);

    if (shouldMoveCamera.current && !isUserInteracting.current) {
      camera.position.lerp(desiredCamPos.current, dt * 3.5);
      if (camera.position.distanceTo(desiredCamPos.current) < 0.12) {
        shouldMoveCamera.current = false;
      }
    }

    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableDamping
      dampingFactor={0.055}
      rotateSpeed={0.68}
      zoomSpeed={0.75}
      minDistance={12}
      maxDistance={mode === 'hero' ? 40 : 34}
      minPolarAngle={0.28}
      maxPolarAngle={Math.PI / 2 - 0.04}
      autoRotate={mode === 'hero' && selectedFloor === null}
      autoRotateSpeed={0.36}
      onStart={() => {
        isUserInteracting.current = true;
        shouldMoveCamera.current = false;
      }}
      onEnd={() => {
        isUserInteracting.current = false;
      }}
    />
  );
}

export function MirageTowerScene({
  mode,
  timeOfDay,
  selectedFloor,
  hoveredFloor,
  onHoverFloor,
  onSelectFloor,
}: MirageTowerProps) {
  const geomCache = useMemo(() => {
    const map = new Map<
      string,
      {
        slab: THREE.ExtrudeGeometry;
        glass: THREE.ExtrudeGeometry;
        rail: THREE.ExtrudeGeometry;
        soffit: THREE.ExtrudeGeometry;
      }
    >();

    for (const spec of FLOOR_GEOMETRIES) {
      const key = `${spec.width}-${spec.depth}-${spec.balconyProjection}-${spec.height}`;
      if (!map.has(key)) {
        const outerW = spec.width + spec.balconyProjection * 2;
        const outerD = spec.depth + spec.balconyProjection * 2;
        map.set(key, {
          slab: createRoundedBoxGeometry(outerW, 0.14, outerD, 1.05, 0.02),
          glass: createRoundedBoxGeometry(spec.width, spec.height - 0.14, spec.depth, 0.65, 0.01),
          rail: createBalconyRimGeometry(outerW - 0.04, outerD - 0.04, 0.04, 0.24, 1.02),
          soffit: createBalconyRimGeometry(outerW - 0.02, outerD - 0.02, 0.05, 0.04, 1.03),
        });
      }
    }

    return map;
  }, []);

  useEffect(() => {
    return () => {
      geomCache.forEach((g) => {
        g.slab.dispose();
        g.glass.dispose();
        g.rail.dispose();
        g.soffit.dispose();
      });
    };
  }, [geomCache]);

  const hasSelection = selectedFloor !== null || hoveredFloor !== null;

  return (
    <>
      <AtmosphereLighting timeOfDay={timeOfDay} />
      <CameraController mode={mode} selectedFloor={selectedFloor} />

      <group>
        <EnvironmentSite timeOfDay={timeOfDay} />

        {FLOOR_GEOMETRIES.map((spec) => {
          const key = `${spec.width}-${spec.depth}-${spec.balconyProjection}-${spec.height}`;
          const sharedGeoms = geomCache.get(key)!;
          return (
            <FloorMesh
              key={spec.floorNumber}
              spec={spec}
              timeOfDay={timeOfDay}
              isSelected={selectedFloor === spec.floorNumber}
              isHovered={hoveredFloor === spec.floorNumber}
              hasSelection={hasSelection}
              sharedGeoms={sharedGeoms}
              onHoverFloor={onHoverFloor}
              onSelectFloor={onSelectFloor}
            />
          );
        })}

        <RooftopCrown timeOfDay={timeOfDay} />
      </group>
    </>
  );
}
