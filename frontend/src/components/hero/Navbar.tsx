'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { TimeOfDay } from '@/types/residence';

interface NavbarProps {
  timeOfDay: TimeOfDay;
  onBookViewing: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'ABOUT', id: 'about' },
  { label: 'RESIDENCES', id: 'residences' },
  { label: 'LOCATION', id: 'location' },
  { label: 'CONTACT', id: 'contact' },
];

export function Navbar({ timeOfDay, onBookViewing, onNavigateSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  const isDayOverHero = !scrolled && timeOfDay === 'day';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-porcelain-100/95 backdrop-blur-md border-b border-coolgrey-200 text-navy-900 py-3.5'
          : isDayOverHero
          ? 'bg-gradient-to-b from-porcelain-50/75 via-porcelain-50/30 to-transparent text-navy-900 py-5'
          : 'bg-gradient-to-b from-navy-950/70 via-navy-950/30 to-transparent text-porcelain-50 py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-12">
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          className="group flex items-baseline gap-3 text-left focus:outline-none"
          aria-label="Mirage Residences Home"
        >
          <span className="font-serif text-xl md:text-2xl tracking-[0.28em] font-light uppercase">
            MIRAGE
          </span>
          <span
            className={`hidden sm:inline-block text-[10px] tracking-[0.3em] uppercase transition-colors ${
              scrolled || isDayOverHero ? 'text-azure-500' : 'text-azure-300'
            }`}
          >
            Residences
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className={`text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-200 ${
                scrolled || isDayOverHero
                  ? 'text-navy-800 hover:text-azure-500'
                  : 'text-porcelain-100/90 hover:text-azure-300'
              }`}
            >
              {item.label}
            </button>
          ))}

          <button
            type="button"
            onClick={onBookViewing}
            className={`px-5 py-2.5 text-[11px] font-medium tracking-[0.22em] uppercase border transition-all duration-300 ${
              scrolled || isDayOverHero
                ? 'border-navy-900 bg-navy-900 text-porcelain-50 hover:bg-azure-500 hover:border-azure-500'
                : 'border-porcelain-100/70 bg-navy-950/35 text-porcelain-50 hover:bg-porcelain-50 hover:text-navy-900'
            }`}
          >
            BOOK A VIEWING
          </button>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={onBookViewing}
            className={`px-3.5 py-2 text-[10px] font-medium tracking-[0.2em] uppercase border transition-colors ${
              scrolled || isDayOverHero
                ? 'border-navy-900 bg-navy-900 text-porcelain-50'
                : 'border-porcelain-100/75 text-porcelain-50'
            }`}
          >
            BOOK
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 focus:outline-none"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-porcelain-100 text-navy-900 border-b border-coolgrey-200"
          >
            <div className="flex flex-col px-6 py-6 gap-4">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="py-2 text-left text-xs tracking-[0.24em] uppercase text-navy-800 border-b border-coolgrey-200/70"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookViewing();
                }}
                className="mt-2 w-full py-3 bg-navy-900 text-porcelain-50 text-xs tracking-[0.24em] uppercase"
              >
                BOOK A VIEWING
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
