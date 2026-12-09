'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Navbar } from '@/components/hero/Navbar';
import { HeroSection } from '@/components/hero/HeroSection';
import { AboutSection, LocationSection } from '@/components/hero/AboutLocationSections';
import { TowerExplorerSection } from '@/components/floor-selector/TowerExplorerSection';
import { FloorExplorationSection } from '@/components/apartment/FloorExplorationSection';
import { FloorPlanViewer } from '@/components/floor-plan/FloorPlanViewer';
import { BookingSection } from '@/components/contact/BookingSection';
import { DEFAULT_FLOOR_NUMBER, getFloorByNumber } from '@/data/residences';
import type { ApartmentUnit, TimeOfDay } from '@/types/residence';

const VirtualTourViewer = dynamic(
  () => import('@/components/virtual-tour/VirtualTourViewer').then((mod) => mod.VirtualTourViewer),
  { ssr: false }
);

export default function HomePage() {
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('sunset');
  const [selectedFloorNumber, setSelectedFloorNumber] = useState<number>(DEFAULT_FLOOR_NUMBER);
  const currentFloor = getFloorByNumber(selectedFloorNumber);

  const [selectedApartmentId, setSelectedApartmentId] = useState<string>(
    currentFloor.apartments[0].id
  );
  const [bookingPreference, setBookingPreference] = useState<string | null>(null);

  const selectedApartment: ApartmentUnit =
    currentFloor.apartments.find((a) => a.id === selectedApartmentId) ??
    currentFloor.apartments[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectFloor = (floorNumber: number) => {
    setSelectedFloorNumber(floorNumber);
    const nextFloor = getFloorByNumber(floorNumber);
    if (!nextFloor.apartments.some((a) => a.id === selectedApartmentId)) {
      setSelectedApartmentId(nextFloor.apartments[0].id);
    }
  };

  const handleInspectFloorFromHero = (floorNumber: number) => {
    handleSelectFloor(floorNumber);
    scrollToSection('floor-exploration');
  };

  const handleViewFloorPlan = (floorNumber: number) => {
    handleSelectFloor(floorNumber);
    scrollToSection('floor-exploration');
  };

  const handleViewApartmentPlan = (apartment: ApartmentUnit) => {
    setSelectedApartmentId(apartment.id);
    scrollToSection('floor-plan');
  };

  const handleBookViewingForUnit = (apartment: ApartmentUnit) => {
    setBookingPreference(
      `Unit ${apartment.unitCode} · ${apartment.type} (${apartment.areaFormatted})`
    );
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-porcelain-100 text-navy-900">
      <Navbar
        timeOfDay={timeOfDay}
        onBookViewing={() => scrollToSection('contact')}
        onNavigateSection={scrollToSection}
      />

      <main>
        {/* Section 1: Full-Screen Interactive 3D Hero with Day/Sunset/Night & Floor Lighting */}
        <HeroSection
          timeOfDay={timeOfDay}
          onChangeTimeOfDay={setTimeOfDay}
          onExploreTower={() => scrollToSection('residences')}
          onInspectFloorFromHero={handleInspectFloorFromHero}
          onBookViewing={() => scrollToSection('contact')}
        />

        {/* Editorial Architecture Overview */}
        <AboutSection onExploreResidences={() => scrollToSection('residences')} />

        {/* Section 2: Interactive 3D Floor Selector */}
        <TowerExplorerSection
          timeOfDay={timeOfDay}
          onChangeTimeOfDay={setTimeOfDay}
          selectedFloorNumber={selectedFloorNumber}
          onSelectFloor={handleSelectFloor}
          onViewFloorPlan={handleViewFloorPlan}
        />

        {/* Section 3: Fully Furnished 3D Floor Plate Cutaway Exploration */}
        <FloorExplorationSection
          floor={currentFloor}
          selectedApartment={selectedApartment}
          onSelectApartment={setSelectedApartmentId}
          onViewApartmentPlan={handleViewApartmentPlan}
          onBackToTower={() => scrollToSection('residences')}
        />

        {/* Section 4: Detailed Interactive Apartment Floor Plan */}
        <FloorPlanViewer
          apartment={selectedApartment}
          onBackToFloor={() => scrollToSection('floor-exploration')}
          onOpenVirtualTour={() => scrollToSection('virtual-tour')}
          onBookViewingForUnit={handleBookViewingForUnit}
        />

        {/* Section 5: Real 360-Degree Equirectangular Virtual Tour */}
        <VirtualTourViewer onBackToFloorPlan={() => scrollToSection('floor-plan')} />

        {/* Coral Quay Waterfront Location Story */}
        <LocationSection onBookViewing={() => scrollToSection('contact')} />

        {/* Section 6: Book a Viewing / Contact Form (Real Elysia + SMTP) */}
        <BookingSection preselectedPreference={bookingPreference} />
      </main>

      <footer className="bg-navy-950 text-coolgrey-300 border-t border-navy-800 py-12">
        <div className="mx-auto flex max-w-[1440px] flex-col md:flex-row items-start md:items-center justify-between gap-6 px-6 md:px-12">
          <div>
            <p className="font-serif text-xl tracking-[0.28em] text-porcelain-100 uppercase">
              MIRAGE RESIDENCES
            </p>
            <p className="mt-1 text-xs text-coolgrey-400">
              480 Mirage Promenade · Coral Quay, Biscayne Bay
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-[10px] font-mono tracking-[0.2em] uppercase text-coolgrey-400">
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="hover:text-azure-300 transition-colors"
            >
              Architecture
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('residences')}
              className="hover:text-azure-300 transition-colors"
            >
              3D Tower
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('virtual-tour')}
              className="hover:text-azure-300 transition-colors"
            >
              360° Tour
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hover:text-azure-300 transition-colors"
            >
              Private Viewing
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
