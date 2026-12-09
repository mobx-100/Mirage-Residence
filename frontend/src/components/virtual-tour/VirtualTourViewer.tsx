'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  ArrowLeft,
  Compass,
  Maximize2,
  Minimize2,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { PANORAMA_ROOMS } from '@/data/residences';
import type { PanoramaRoom } from '@/types/residence';
import { isWebGLAvailable } from '@/lib/webgl';

interface VirtualTourViewerProps {
  onBackToFloorPlan: () => void;
}

interface PanoramaCameraState {
  targetLon: number;
  targetLat: number;
  currentLon: number;
  currentLat: number;
  targetFov: number;
  currentFov: number;
  autoRotate: boolean;
  isDragging: boolean;
}

function PanoramaSphere({
  room,
  camStateRef,
  onTextureLoaded,
}: {
  room: PanoramaRoom;
  camStateRef: React.MutableRefObject<PanoramaCameraState>;
  onTextureLoaded: () => void;
}) {
  const { camera } = useThree();
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();

    loader.load(room.imageUrl, (loaded) => {
      if (!active) {
        loaded.dispose();
        return;
      }
      loaded.colorSpace = THREE.SRGBColorSpace;
      loaded.wrapS = THREE.RepeatWrapping;
      loaded.repeat.x = -1;
      loaded.minFilter = THREE.LinearFilter;
      loaded.magFilter = THREE.LinearFilter;
      loaded.needsUpdate = true;

      setTexture((prev) => {
        if (prev) prev.dispose();
        return loaded;
      });
      onTextureLoaded();
    });

    return () => {
      active = false;
    };
  }, [room.imageUrl, onTextureLoaded]);

  useEffect(() => {
    return () => {
      setTexture((prev) => {
        if (prev) prev.dispose();
        return null;
      });
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const state = camStateRef.current;

    if (state.autoRotate && !state.isDragging) {
      state.targetLon += dt * 4.5;
    }

    state.currentLon = THREE.MathUtils.lerp(state.currentLon, state.targetLon, dt * 8);
    state.currentLat = THREE.MathUtils.lerp(state.currentLat, state.targetLat, dt * 8);
    state.currentFov = THREE.MathUtils.lerp(state.currentFov, state.targetFov, dt * 8);

    const persp = camera as THREE.PerspectiveCamera;
    if (Math.abs(persp.fov - state.currentFov) > 0.05) {
      persp.fov = state.currentFov;
      persp.updateProjectionMatrix();
    }

    const phi = THREE.MathUtils.degToRad(90 - state.currentLat);
    const theta = THREE.MathUtils.degToRad(state.currentLon);

    const lookAtPoint = new THREE.Vector3(
      50 * Math.sin(phi) * Math.cos(theta),
      50 * Math.cos(phi),
      50 * Math.sin(phi) * Math.sin(theta)
    );
    camera.lookAt(lookAtPoint);
  });

  if (!texture) return null;

  return (
    <mesh>
      <sphereGeometry args={[50, 64, 48]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} />
    </mesh>
  );
}

export function VirtualTourViewer({ onBackToFloorPlan }: VirtualTourViewerProps) {
  const [activeRoomId, setActiveRoomId] = useState<PanoramaRoom['id']>('living');
  const [isLoadingTexture, setIsLoadingTexture] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fovDisplay, setFovDisplay] = useState(72);
  const [webglOk, setWebglOk] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; lon: number; lat: number } | null>(null);
  const camStateRef = useRef<PanoramaCameraState>({
    targetLon: 180,
    targetLat: 0,
    currentLon: 180,
    currentLat: 0,
    targetFov: 72,
    currentFov: 72,
    autoRotate: true,
    isDragging: false,
  });

  const activeRoom = PANORAMA_ROOMS.find((r) => r.id === activeRoomId) ?? PANORAMA_ROOMS[0];

  useEffect(() => {
    setWebglOk(isWebGLAvailable());
  }, []);

  useEffect(() => {
    camStateRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleSelectRoom = (room: PanoramaRoom) => {
    if (room.id === activeRoomId) return;
    setIsLoadingTexture(true);
    setActiveRoomId(room.id);
    const startLon = 180 + room.initialYaw * 45;
    camStateRef.current.targetLon = startLon;
    camStateRef.current.currentLon = startLon;
    camStateRef.current.targetLat = 0;
    camStateRef.current.currentLat = 0;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    camStateRef.current.isDragging = true;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      lon: camStateRef.current.targetLon,
      lat: camStateRef.current.targetLat,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!camStateRef.current.isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    camStateRef.current.targetLon = dragStartRef.current.lon - dx * 0.22;
    camStateRef.current.targetLat = Math.max(
      -72,
      Math.min(72, dragStartRef.current.lat + dy * 0.18)
    );
  };

  const handlePointerUp = () => {
    camStateRef.current.isDragging = false;
    dragStartRef.current = null;
  };

  const updateZoom = (deltaFov: number) => {
    const next = Math.max(38, Math.min(92, camStateRef.current.targetFov + deltaFov));
    camStateRef.current.targetFov = next;
    setFovDisplay(Math.round(next));
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    updateZoom(e.deltaY > 0 ? 5 : -5);
  };

  const handleReset = () => {
    camStateRef.current.targetLon = 180 + activeRoom.initialYaw * 45;
    camStateRef.current.targetLat = 0;
    camStateRef.current.targetFov = 72;
    setFovDisplay(72);
  };

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen denied by browser context
    }
  };

  return (
    <section
      id="virtual-tour"
      className="relative bg-navy-950 text-porcelain-100 border-t border-navy-800 py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <button
                type="button"
                onClick={onBackToFloorPlan}
                className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.22em] uppercase text-coolgrey-400 hover:text-porcelain-100 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Floor Plan
              </button>
              <span className="text-navy-700">/</span>
              <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-azure-300">
                05 · 360° Virtual Room Tour
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-porcelain-50">
              Inside Mirage Residences
            </h2>
          </div>

          {/* Room Switching Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Virtual tour rooms">
            {PANORAMA_ROOMS.map((room, index) => {
              const isActive = room.id === activeRoom.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectRoom(room)}
                  className={`px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase border transition-colors ${
                    isActive
                      ? 'border-azure-400 bg-azure-500 text-porcelain-50'
                      : 'border-navy-700 bg-navy-900 text-coolgrey-300 hover:border-azure-400 hover:text-porcelain-50'
                  }`}
                >
                  <span className="font-mono text-[10px] mr-2 opacity-75">0{index + 1}</span>
                  {room.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 360 Equirectangular Viewer Frame */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onWheel={handleWheel}
          className="relative h-[440px] sm:h-[540px] lg:h-[640px] w-full overflow-hidden border border-navy-700 bg-navy-900 select-none touch-none cursor-grab active:cursor-grabbing"
        >
          {!webglOk ? (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
              <p className="font-serif text-2xl text-porcelain-100 mb-2">
                360° Panorama Requires WebGL
              </p>
              <p className="text-xs text-coolgrey-400 max-w-md">
                Enable hardware acceleration or WebGL in your browser to look around the
                equirectangular residence rooms.
              </p>
            </div>
          ) : (
            <Canvas
              dpr={[1, 1.75]}
              camera={{ position: [0, 0, 0.1], fov: 72, near: 0.1, far: 100 }}
              gl={{ antialias: true }}
            >
              <PanoramaSphere
                room={activeRoom}
                camStateRef={camStateRef}
                onTextureLoaded={() => setIsLoadingTexture(false)}
              />
            </Canvas>
          )}

          {isLoadingTexture && webglOk && (
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center bg-navy-950/75 backdrop-blur-sm">
              <div className="h-8 w-8 animate-spin rounded-full border border-azure-400 border-t-transparent mb-3" />
              <p className="text-[10px] font-mono tracking-[0.28em] uppercase text-azure-300">
                Loading 360° Equirectangular Environment
              </p>
            </div>
          )}

          {/* Top-Left Room Overlay */}
          <div className="pointer-events-none absolute top-4 left-4 z-20 max-w-sm bg-navy-950/78 backdrop-blur-md border border-navy-700 px-4 py-3">
            <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.22em] uppercase text-azure-300">
              <Compass className="h-3.5 w-3.5" />
              <span>
                {activeRoom.subtitle} · {activeRoom.dimensions}
              </span>
            </div>
            <h3 className="mt-1 font-serif text-2xl font-light text-porcelain-50">
              {activeRoom.label}
            </h3>
            <p className="mt-1 text-xs text-coolgrey-300 leading-relaxed hidden sm:block">
              {activeRoom.description}
            </p>
          </div>

          <div className="pointer-events-none absolute top-4 right-4 z-20 hidden md:block bg-navy-950/75 border border-navy-700 px-3 py-1.5 text-[10px] font-mono tracking-[0.2em] uppercase text-porcelain-200">
            Drag 360° to Look Around
          </div>

          {/* Bottom Control Dock */}
          <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToFloorPlan}
              className="inline-flex items-center gap-2 bg-navy-950/85 border border-navy-700 px-4 py-2.5 text-[10px] font-mono tracking-[0.2em] uppercase text-porcelain-100 hover:border-azure-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-azure-300" />
              Floor Plan
            </button>

            <div className="flex items-center gap-1.5 bg-navy-950/85 border border-navy-700 p-1">
              <button
                type="button"
                onClick={() => updateZoom(8)}
                className="p-2 text-porcelain-100 hover:bg-navy-800 transition-colors"
                aria-label="Zoom out 360 panorama"
                title="Zoom Out"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="px-2 font-mono text-[10px] text-coolgrey-300">
                FOV {fovDisplay}°
              </span>
              <button
                type="button"
                onClick={() => updateZoom(-8)}
                className="p-2 text-porcelain-100 hover:bg-navy-800 transition-colors"
                aria-label="Zoom in 360 panorama"
                title="Zoom In"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
              <div className="h-4 w-px bg-navy-700 mx-0.5" />
              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 text-[10px] font-mono uppercase tracking-wider text-porcelain-100 hover:bg-navy-800 transition-colors"
                aria-label={autoRotate ? 'Pause auto rotation' : 'Resume auto rotation'}
              >
                {autoRotate ? (
                  <Pause className="h-3.5 w-3.5 text-azure-300" />
                ) : (
                  <Play className="h-3.5 w-3.5 text-azure-300" />
                )}
                <span className="hidden sm:inline">{autoRotate ? 'Drift' : 'Paused'}</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="p-2 text-porcelain-100 hover:bg-navy-800 transition-colors"
                aria-label="Reset camera angle"
                title="Reset View"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                className="p-2 text-porcelain-100 hover:bg-navy-800 transition-colors"
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                title="Toggle Fullscreen"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5 text-azure-300" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5 text-azure-300" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
