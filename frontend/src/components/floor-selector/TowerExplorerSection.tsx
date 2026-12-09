'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowRight, Building2, Compass, Moon, Sparkles, Sun, Sunset } from 'lucide-react';
import { FLOORS, getFloorByNumber } from '@/data/residences';
import type { TimeOfDay } from '@/types/residence';

const TowerCanvas = dynamic(
  () => import('@/components/building/TowerCanvas').then((mod) => mod.TowerCanvas),
  { ssr: false }
);

interface TowerExplorerSectionProps {
  timeOfDay: TimeOfDay;
  onChangeTimeOfDay: (mode: TimeOfDay) => void;
  selectedFloorNumber: number;
  onSelectFloor: (floorNumber: number) => void;
  onViewFloorPlan: (floorNumber: number) => void;
}

const LIGHT_MODES: Array<{
  id: TimeOfDay;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'day', label: 'Day', icon: Sun },
  { id: 'sunset', label: 'Sunset', icon: Sunset },
  { id: 'night', label: 'Night', icon: Moon },
];

export function TowerExplorerSection({
  timeOfDay,
  onChangeTimeOfDay,
  selectedFloorNumber,
  onSelectFloor,
  onViewFloorPlan,
}: TowerExplorerSectionProps) {
  const [hoveredFloor, setHoveredFloor] = useState<number | null>(null);
  const selectedFloor = getFloorByNumber(selectedFloorNumber);
  const availableCount = selectedFloor.apartments.filter((a) => a.status === 'Available').length;

  return (
    <section
      id="residences"
      className="relative bg-porcelain-200 text-navy-900 border-t border-coolgrey-200 py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-azure-500 mb-3">
              02 · Interactive Building Explorer
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-navy-900">
              Select a Residence Level
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center border border-coolgrey-300 bg-porcelain-50 p-1">
              {LIGHT_MODES.map((opt) => {
                const Icon = opt.icon;
                const active = timeOfDay === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeTimeOfDay(opt.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? 'bg-navy-900 text-porcelain-50'
                        : 'text-navy-700 hover:bg-porcelain-200'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main 3D Tower + Vertical Floor Selector Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-coolgrey-300 bg-porcelain-100">
          {/* Vertical Floor Selector */}
          <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-coolgrey-300 bg-porcelain-50 flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-coolgrey-200">
              <span className="text-[10px] font-mono tracking-[0.24em] uppercase text-coolgrey-500">
                Elevation Stack
              </span>
              <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-azure-500">
                22 Levels
              </span>
            </div>

            {/* Mobile Horizontal Selector */}
            <div className="flex lg:hidden overflow-x-auto gap-2 px-4 py-3 border-b border-coolgrey-200">
              {FLOORS.map((floor) => {
                const isSelected = floor.floorNumber === selectedFloorNumber;
                const avail = floor.apartments.filter((a) => a.status === 'Available').length;
                return (
                  <button
                    key={floor.floorNumber}
                    type="button"
                    onClick={() => onSelectFloor(floor.floorNumber)}
                    className={`shrink-0 px-3.5 py-2 border text-left transition-colors ${
                      isSelected
                        ? 'border-azure-500 bg-navy-900 text-porcelain-50'
                        : 'border-coolgrey-200 bg-porcelain-100 text-navy-800'
                    }`}
                  >
                    <div className="text-[11px] font-medium tracking-[0.12em] uppercase">
                      {floor.label}
                    </div>
                    <div
                      className={`text-[10px] font-mono ${
                        isSelected ? 'text-azure-300' : 'text-coolgrey-500'
                      }`}
                    >
                      {avail} Avail
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Desktop Vertical Scrollable Stack */}
            <div className="hidden lg:block max-h-[540px] overflow-y-auto divide-y divide-coolgrey-200/70">
              {FLOORS.map((floor) => {
                const isSelected = floor.floorNumber === selectedFloorNumber;
                const isHovered = hoveredFloor === floor.floorNumber;
                const avail = floor.apartments.filter((a) => a.status === 'Available').length;

                return (
                  <button
                    key={floor.floorNumber}
                    type="button"
                    onMouseEnter={() => setHoveredFloor(floor.floorNumber)}
                    onMouseLeave={() => setHoveredFloor(null)}
                    onClick={() => onSelectFloor(floor.floorNumber)}
                    className={`group flex w-full items-center justify-between px-5 py-2.5 text-left transition-all duration-200 ${
                      isSelected
                        ? 'bg-navy-900 text-porcelain-50'
                        : isHovered
                        ? 'bg-porcelain-200 text-navy-900'
                        : 'bg-porcelain-50 text-navy-800 hover:bg-porcelain-200/70'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isSelected
                            ? 'bg-azure-300'
                            : isHovered
                            ? 'bg-azure-500'
                            : 'bg-coolgrey-300'
                        }`}
                      />
                      <span className="text-xs font-medium tracking-[0.14em] uppercase">
                        {floor.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-[10px] ${
                          isSelected ? 'text-coolgrey-300' : 'text-coolgrey-500'
                        }`}
                      >
                        {floor.elevationTag}
                      </span>
                      <span
                        className={`px-2 py-0.5 text-[10px] font-mono ${
                          isSelected
                            ? 'bg-azure-500/30 text-azure-300 border border-azure-400/40'
                            : avail > 0
                            ? 'bg-porcelain-200 text-navy-800'
                            : 'bg-coolgrey-200/60 text-coolgrey-500'
                        }`}
                      >
                        {avail} Avail
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Interactive Tower Canvas */}
          <div className="lg:col-span-6 relative h-[420px] sm:h-[520px] lg:h-[600px] bg-porcelain-200">
            <TowerCanvas
              mode="explorer"
              timeOfDay={timeOfDay}
              selectedFloor={selectedFloorNumber}
              hoveredFloor={hoveredFloor}
              onHoverFloor={setHoveredFloor}
              onSelectFloor={onSelectFloor}
            />

            <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between">
              <div className="bg-porcelain-50/92 backdrop-blur-sm border border-coolgrey-300 px-3.5 py-2">
                <p className="text-[9px] font-mono tracking-[0.24em] uppercase text-coolgrey-500">
                  Active Illumination
                </p>
                <p className="font-serif text-lg text-navy-900">
                  {selectedFloor.label}
                  {hoveredFloor && hoveredFloor !== selectedFloorNumber
                    ? ` · Preview ${getFloorByNumber(hoveredFloor).label}`
                    : ''}
                </p>
              </div>

              <div className="hidden sm:block bg-navy-900/90 text-porcelain-100 px-3 py-1.5 text-[10px] font-mono tracking-[0.18em] uppercase">
                Click Floor or Drag to Orbit
              </div>
            </div>
          </div>

          {/* Selected Floor Summary Panel */}
          <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-coolgrey-300 bg-porcelain-50 p-6 md:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-coolgrey-200 pb-4">
                <div>
                  <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-azure-500">
                    Selected Floor
                  </p>
                  <h3 className="mt-1 font-serif text-3xl font-light text-navy-900">
                    {selectedFloor.label}
                  </h3>
                </div>
                <Building2 className="h-5 w-5 text-azure-500" />
              </div>

              <div className="grid grid-cols-2 gap-4 py-5 border-b border-coolgrey-200">
                <div>
                  <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-coolgrey-500">
                    Available Units
                  </p>
                  <p className="mt-1 font-serif text-2xl text-navy-900">
                    {availableCount}{' '}
                    <span className="text-sm font-sans text-coolgrey-500">
                      of {selectedFloor.apartments.length}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-coolgrey-500">
                    Ceiling Height
                  </p>
                  <p className="mt-1 font-serif text-2xl text-navy-900">
                    {selectedFloor.ceilingHeight}
                  </p>
                </div>
              </div>

              <div className="py-5 space-y-3">
                <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-coolgrey-500">
                  Floor Plate Residences
                </p>
                {selectedFloor.apartments.map((apt) => (
                  <div
                    key={apt.id}
                    className="flex items-center justify-between border border-coolgrey-200 bg-porcelain-100 px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-xs font-medium text-navy-900">
                        Unit {apt.unitCode} · {apt.bedrooms} Bed
                      </p>
                      <p className="text-[11px] text-coolgrey-500">{apt.areaFormatted}</p>
                    </div>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider ${
                        apt.status === 'Available'
                          ? 'bg-azure-500/15 text-azure-600 border border-azure-400/40'
                          : 'bg-coolgrey-200 text-coolgrey-500'
                      }`}
                    >
                      {apt.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 space-y-3 border-t border-coolgrey-200">
              <div className="flex items-center gap-2 text-[11px] text-coolgrey-500">
                <Compass className="h-3.5 w-3.5 text-azure-500" />
                <span>Elevation {selectedFloor.elevationTag} above Biscayne Bay</span>
              </div>
              <button
                type="button"
                onClick={() => onViewFloorPlan(selectedFloorNumber)}
                className="group flex w-full items-center justify-center gap-3 bg-navy-900 px-6 py-4 text-xs font-medium tracking-[0.22em] uppercase text-porcelain-50 hover:bg-azure-500 transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5 text-azure-300 group-hover:text-porcelain-50" />
                <span>VIEW FLOOR PLAN</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
