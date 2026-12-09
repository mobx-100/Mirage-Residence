'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { MirageTowerScene, TowerMode } from './MirageTower';
import type { TimeOfDay } from '@/types/residence';
import { isWebGLAvailable } from '@/lib/webgl';

interface TowerCanvasProps {
  mode: TowerMode;
  timeOfDay: TimeOfDay;
  selectedFloor: number | null;
  hoveredFloor: number | null;
  onHoverFloor?: (floorNumber: number | null) => void;
  onSelectFloor?: (floorNumber: number) => void;
}

function WebGLFallback({ mode }: { mode: TowerMode }) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center p-8 text-center ${
        mode === 'hero' ? 'bg-navy-900 text-porcelain-100' : 'bg-porcelain-200 text-navy-900'
      }`}
    >
      <p className="text-[10px] font-mono tracking-[0.28em] uppercase text-azure-400 mb-3">
        Architectural 3D Viewport
      </p>
      <h3 className="font-serif text-2xl font-light mb-2">
        Interactive WebGL Context Unavailable
      </h3>
      <p className="max-w-md text-xs text-coolgrey-400 leading-relaxed">
        Your browser or device has WebGL disabled. You can still browse all 22 residential
        levels, inspect furnished floor cutaways, view detailed architectural floor plans, and book
        a private viewing below.
      </p>
    </div>
  );
}

export function TowerCanvas({
  mode,
  timeOfDay,
  selectedFloor,
  hoveredFloor,
  onHoverFloor,
  onSelectFloor,
}: TowerCanvasProps) {
  const [webglSupported, setWebglSupported] = useState<boolean>(true);
  const [sceneReady, setSceneReady] = useState<boolean>(false);

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
  }, []);

  if (!webglSupported) {
    return <WebGLFallback mode={mode} />;
  }

  return (
    <div className="relative h-full w-full">
      {!sceneReady && (
        <div
          className={`pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center transition-opacity duration-500 ${
            mode === 'hero' ? 'bg-navy-950 text-porcelain-100' : 'bg-porcelain-200 text-navy-900'
          }`}
        >
          <div className="h-8 w-8 animate-spin rounded-full border border-azure-400 border-t-transparent mb-4" />
          <p className="text-[10px] tracking-[0.32em] uppercase text-azure-400">
            Initializing Architectural Model
          </p>
        </div>
      )}

      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{
          position: mode === 'hero' ? [20, 12.8, 23] : [17, 13, 17],
          fov: 38,
          near: 0.5,
          far: 180,
        }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        onCreated={() => setSceneReady(true)}
      >
        <Suspense fallback={null}>
          <MirageTowerScene
            mode={mode}
            timeOfDay={timeOfDay}
            selectedFloor={selectedFloor}
            hoveredFloor={hoveredFloor}
            onHoverFloor={onHoverFloor}
            onSelectFloor={onSelectFloor}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
