'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Moon, Move3d, Sparkles, Sun, Sunset, X } from 'lucide-react';
import { getFloorByNumber } from '@/data/residences';
import type { TimeOfDay } from '@/types/residence';

const TowerCanvas = dynamic(
  () => import('@/components/building/TowerCanvas').then((mod) => mod.TowerCanvas),
  { ssr: false }
);

interface HeroSectionProps {
  timeOfDay: TimeOfDay;
  onChangeTimeOfDay: (mode: TimeOfDay) => void;
  onExploreTower: () => void;
  onInspectFloorFromHero: (floorNumber: number) => void;
  onBookViewing: () => void;
}

const ATMOSPHERE_OPTIONS: Array<{
  id: TimeOfDay;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'day', label: 'Day', icon: Sun },
  { id: 'sunset', label: 'Sunset', icon: Sunset },
  { id: 'night', label: 'Night', icon: Moon },
];

export function HeroSection({
  timeOfDay,
  onChangeTimeOfDay,
  onExploreTower,
  onInspectFloorFromHero,
  onBookViewing,
}: HeroSectionProps) {
  const [hoveredHeroFloor, setHoveredHeroFloor] = useState<number | null>(null);
  const [selectedHeroFloor, setSelectedHeroFloor] = useState<number | null>(null);

  const activeFloorNumber = hoveredHeroFloor ?? selectedHeroFloor;
  const activeFloorData = activeFloorNumber ? getFloorByNumber(activeFloorNumber) : null;
  const activeAvailCount = activeFloorData
    ? activeFloorData.apartments.filter((a) => a.status === 'Available').length
    : 0;

  const isDay = timeOfDay === 'day';

  return (
    <section
      id="hero"
      className={`relative h-screen min-h-[700px] max-h-[1080px] w-full overflow-hidden transition-colors duration-700 ${
        isDay ? 'bg-[#C9DCF0] text-navy-900' : 'bg-navy-950 text-porcelain-50'
      }`}
    >
      {/* Interactive 3D Architectural Tower Scene with Floor Lighting & Day/Sunset/Night */}
      <div className="absolute inset-0 z-0">
        <TowerCanvas
          mode="hero"
          timeOfDay={timeOfDay}
          selectedFloor={selectedHeroFloor}
          hoveredFloor={hoveredHeroFloor}
          onHoverFloor={setHoveredHeroFloor}
          onSelectFloor={(floorNum) =>
            setSelectedHeroFloor((prev) => (prev === floorNum ? null : floorNum))
          }
        />
      </div>

      {/* Adaptive Editorial Vignette */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-700 ${
          isDay
            ? 'bg-gradient-to-r from-porcelain-100/80 via-porcelain-100/25 to-transparent'
            : 'bg-gradient-to-r from-navy-950/80 via-navy-950/28 to-transparent'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 ${
          isDay
            ? 'bg-gradient-to-t from-porcelain-200/75 to-transparent'
            : 'bg-gradient-to-t from-navy-950/85 to-transparent'
        }`}
      />

      {/* Editorial Hero Typography & Interactive Controls */}
      <div className="pointer-events-none relative z-20 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-6 pt-28 pb-10 md:px-12 md:pt-32 md:pb-12">
        <div className="my-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            >
              <p
                className={`mb-4 text-[10px] md:text-[11px] font-medium tracking-[0.34em] uppercase ${
                  isDay ? 'text-azure-600' : 'text-azure-300'
                }`}
              >
                Coral Quay · Biscayne Bay Waterfront
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-light leading-[0.95] tracking-[0.06em]">
                MIRAGE
                <span
                  className={`mt-2 block text-2xl sm:text-3xl md:text-4xl tracking-[0.26em] ${
                    isDay ? 'text-navy-700' : 'text-porcelain-200/90'
                  }`}
                >
                  RESIDENCES
                </span>
              </h1>

              <p
                className={`mt-6 max-w-md font-serif text-lg md:text-xl italic font-light ${
                  isDay ? 'text-navy-700' : 'text-porcelain-200/90'
                }`}
              >
                &ldquo;An elevated perspective on extraordinary living.&rdquo;
              </p>

              <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreTower}
                  className="px-7 py-3.5 bg-azure-500 text-porcelain-50 text-[11px] font-medium tracking-[0.24em] uppercase hover:bg-azure-400 transition-colors"
                >
                  Explore Tower
                </button>
                <button
                  type="button"
                  onClick={onBookViewing}
                  className={`px-7 py-3.5 border text-[11px] font-medium tracking-[0.24em] uppercase transition-colors ${
                    isDay
                      ? 'border-navy-900 bg-porcelain-50/75 text-navy-900 hover:bg-navy-900 hover:text-porcelain-50'
                      : 'border-porcelain-200/50 bg-navy-950/45 backdrop-blur-sm text-porcelain-100 hover:bg-porcelain-50 hover:text-navy-900'
                  }`}
                >
                  Book a Viewing
                </button>
              </div>
            </motion.div>
          </div>

          {/* Interactive Hero Floor Illumination Readout Card */}
          <AnimatePresence>
            {activeFloorData && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-auto w-full max-w-xs border border-azure-400/50 bg-navy-950/88 backdrop-blur-md text-porcelain-50 p-5 shadow-xl"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-1.5 text-[9px] font-mono tracking-[0.24em] uppercase text-azure-300">
                      <Sparkles className="h-3 w-3" />
                      {selectedHeroFloor ? 'Illuminated Floor' : 'Floor Preview'}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-light">
                      {activeFloorData.label}
                    </h3>
                  </div>
                  {selectedHeroFloor && (
                    <button
                      type="button"
                      onClick={() => setSelectedHeroFloor(null)}
                      className="p-1 text-coolgrey-300 hover:text-porcelain-50"
                      aria-label="Clear floor highlight"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between border-y border-navy-700 py-2.5 text-[11px] font-mono">
                  <span className="text-coolgrey-300">{activeFloorData.elevationTag}</span>
                  <span className="text-azure-300">
                    {activeAvailCount} of {activeFloorData.apartments.length} Available
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onInspectFloorFromHero(activeFloorData.floorNumber)}
                  className="mt-3.5 flex w-full items-center justify-center gap-2 bg-azure-500 px-4 py-2.5 text-[10px] font-medium tracking-[0.2em] uppercase text-porcelain-50 hover:bg-azure-400 transition-colors"
                >
                  <span>Inspect Floor</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Controls: Orbit + Floor Hint, Day/Sunset/Night Switcher, Scroll Cue */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div
            className={`flex items-center gap-2.5 text-[10px] tracking-[0.22em] uppercase ${
              isDay ? 'text-navy-800' : 'text-porcelain-200/80'
            }`}
          >
            <Move3d className={`h-4 w-4 ${isDay ? 'text-azure-600' : 'text-azure-300'}`} />
            <span>Drag to Orbit · Hover or Click Tower Floors to Illuminate</span>
          </div>

          {/* Day / Sunset / Night Atmosphere Selector */}
          <div
            className={`pointer-events-auto inline-flex items-center border p-1 backdrop-blur-md ${
              isDay
                ? 'border-coolgrey-300 bg-porcelain-50/85 text-navy-900'
                : 'border-navy-700 bg-navy-950/80 text-porcelain-100'
            }`}
            role="group"
            aria-label="Time of day lighting mode"
          >
            {ATMOSPHERE_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = timeOfDay === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeTimeOfDay(opt.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[10px] font-mono uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? 'bg-azure-500 text-porcelain-50'
                      : isDay
                      ? 'text-navy-700 hover:bg-porcelain-200'
                      : 'text-coolgrey-300 hover:text-porcelain-50 hover:bg-navy-800'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onExploreTower}
            className={`pointer-events-auto group hidden sm:flex flex-col items-center gap-2 text-[10px] tracking-[0.28em] uppercase transition-colors ${
              isDay
                ? 'text-navy-800 hover:text-azure-600'
                : 'text-porcelain-200/80 hover:text-azure-300'
            }`}
            aria-label="Scroll to interactive floor selector"
          >
            <span>Discover</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                isDay
                  ? 'border-navy-700/40 group-hover:border-azure-600'
                  : 'border-porcelain-200/30 group-hover:border-azure-300'
              }`}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
