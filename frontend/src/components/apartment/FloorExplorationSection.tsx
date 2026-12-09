'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Bath, BedDouble, CheckCircle2, Clock3, Maximize2 } from 'lucide-react';
import type { ApartmentUnit, FloorData } from '@/types/residence';

const FloorCutaway3D = dynamic(
  () => import('./FloorCutaway3D').then((mod) => mod.FloorCutaway3D),
  { ssr: false }
);

interface FloorExplorationSectionProps {
  floor: FloorData;
  selectedApartment: ApartmentUnit;
  onSelectApartment: (apartmentId: string) => void;
  onViewApartmentPlan: (apartment: ApartmentUnit) => void;
  onBackToTower: () => void;
}

export function FloorExplorationSection({
  floor,
  selectedApartment,
  onSelectApartment,
  onViewApartmentPlan,
  onBackToTower,
}: FloorExplorationSectionProps) {
  const [hoveredApartmentId, setHoveredApartmentId] = useState<string | null>(null);

  return (
    <section
      id="floor-exploration"
      className="relative bg-porcelain-100 text-navy-900 border-t border-coolgrey-200 py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Top Bar & Context */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <button
                type="button"
                onClick={onBackToTower}
                className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.22em] uppercase text-coolgrey-500 hover:text-navy-900 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to 3D Tower
              </button>
              <span className="text-coolgrey-300">/</span>
              <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-azure-500">
                03 · Furnished Floor Cutaway
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-navy-900">
              {floor.label} — Residence Selection
            </h2>
          </div>

          <div className="flex items-center gap-6 text-[11px] font-mono tracking-[0.16em] uppercase">
            <span className="inline-flex items-center gap-2 text-navy-800">
              <span className="h-2.5 w-2.5 bg-azure-500 inline-block" />
              Available
            </span>
            <span className="inline-flex items-center gap-2 text-coolgrey-500">
              <span className="h-2.5 w-2.5 bg-coolgrey-300 inline-block" />
              Reserved
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-coolgrey-300 bg-porcelain-50">
          {/* Interactive Furnished 3D Cutaway Viewport */}
          <div className="lg:col-span-7 relative h-[420px] sm:h-[500px] lg:h-[600px] bg-porcelain-200 border-b lg:border-b-0 lg:border-r border-coolgrey-300">
            <FloorCutaway3D
              apartments={floor.apartments}
              selectedApartmentId={selectedApartment.id}
              hoveredApartmentId={hoveredApartmentId}
              onHoverApartment={setHoveredApartmentId}
              onSelectApartment={onSelectApartment}
            />

            <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between">
              <div className="bg-porcelain-50/92 backdrop-blur-sm border border-coolgrey-300 px-3.5 py-2">
                <p className="text-[9px] font-mono tracking-[0.24em] uppercase text-coolgrey-500">
                  Furnished 3D Architectural Cutaway
                </p>
                <p className="font-serif text-base text-navy-900">
                  {floor.label} · {floor.elevationTag} · Central Core + {floor.apartments.length}{' '}
                  Residences
                </p>
              </div>
              <div className="hidden sm:block bg-navy-900/90 text-porcelain-100 px-3 py-1.5 text-[10px] font-mono tracking-[0.18em] uppercase">
                Orbit &amp; Click Any Suite
              </div>
            </div>
          </div>

          {/* Right Panel: Selectable Residence List + Full Specification Card */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 md:p-8">
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-coolgrey-500 mb-3">
                  Residences on {floor.label}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                  {floor.apartments.map((apt) => {
                    const isSelected = apt.id === selectedApartment.id;
                    const isAvail = apt.status === 'Available';
                    return (
                      <button
                        key={apt.id}
                        type="button"
                        onMouseEnter={() => setHoveredApartmentId(apt.id)}
                        onMouseLeave={() => setHoveredApartmentId(null)}
                        onClick={() => onSelectApartment(apt.id)}
                        className={`flex items-center justify-between border px-4 py-3 text-left transition-all ${
                          isSelected
                            ? 'border-navy-900 bg-navy-900 text-porcelain-50'
                            : isAvail
                            ? 'border-coolgrey-200 bg-porcelain-100 text-navy-900 hover:border-azure-400'
                            : 'border-coolgrey-200 bg-porcelain-200/60 text-coolgrey-500 hover:border-coolgrey-300'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-medium tracking-wider">
                              {apt.unitCode}
                            </span>
                            <span className="text-xs font-medium">{apt.type}</span>
                          </div>
                          <p
                            className={`text-[11px] mt-0.5 ${
                              isSelected ? 'text-coolgrey-300' : 'text-coolgrey-500'
                            }`}
                          >
                            {apt.areaFormatted} · {apt.bedrooms} Bed · {apt.bathrooms} Bath
                          </p>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono uppercase ${
                            isSelected
                              ? isAvail
                                ? 'bg-azure-500 text-porcelain-50'
                                : 'bg-navy-700 text-coolgrey-200'
                              : isAvail
                              ? 'bg-azure-500/15 text-azure-600'
                              : 'bg-coolgrey-200 text-coolgrey-500'
                          }`}
                        >
                          {isAvail ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <Clock3 className="h-3 w-3" />
                          )}
                          {apt.status}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Residence Information Panel */}
              <motion.div
                key={selectedApartment.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="border-t border-coolgrey-200 pt-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-azure-500">
                      {selectedApartment.wingLabel} · Unit {selectedApartment.unitCode}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl md:text-3xl font-light text-navy-900">
                      {selectedApartment.type}
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-coolgrey-500">
                      Offering
                    </p>
                    <p className="font-serif text-2xl text-navy-900">
                      {selectedApartment.priceFormatted}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs md:text-sm text-navy-700 leading-relaxed">
                  {selectedApartment.summary}
                </p>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 border-y border-coolgrey-200 py-4">
                  <div>
                    <p className="text-[9px] font-mono uppercase tracking-[0.18em] text-coolgrey-500">
                      Total Area
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-navy-900">
                      <Maximize2 className="h-3.5 w-3.5 text-azure-500" />
                      {selectedApartment.areaFormatted}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] font-mono uppercase tracking-[0.18em] text-coolgrey-500">
                      Bedrooms
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-navy-900">
                      <BedDouble className="h-3.5 w-3.5 text-azure-500" />
                      {selectedApartment.bedrooms}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] font-mono uppercase tracking-[0.18em] text-coolgrey-500">
                      Bathrooms
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-navy-900">
                      <Bath className="h-3.5 w-3.5 text-azure-500" />
                      {selectedApartment.bathrooms}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] font-mono uppercase tracking-[0.18em] text-coolgrey-500">
                      Balconies
                    </p>
                    <p className="mt-1 text-sm font-medium text-navy-900">
                      {selectedApartment.balconies} Terraces
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => onViewApartmentPlan(selectedApartment)}
                className="group flex w-full items-center justify-center gap-3 bg-navy-900 px-6 py-4 text-xs font-medium tracking-[0.22em] uppercase text-porcelain-50 hover:bg-azure-500 transition-colors"
              >
                <span>VIEW APARTMENT</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
