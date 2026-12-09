'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Layers, ShieldCheck } from 'lucide-react';

export function AboutSection({ onExploreResidences }: { onExploreResidences: () => void }) {
  return (
    <section
      id="about"
      className="relative bg-porcelain-100 text-navy-900 border-t border-coolgrey-200 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-azure-500 mb-5">
              01 · Architectural Philosophy
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light leading-[1.12] tracking-tight text-navy-900">
              Sculpted in Coastal Light, Steel &amp; Cantilevered Horizon.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 space-y-8"
          >
            <p className="text-base md:text-lg leading-relaxed text-navy-700 font-light">
              Rising twenty-two residential levels above a landscaped coastal podium, Mirage
              Residences reimagines waterfront living along Coral Quay. Crisp architectural
              concrete balconies wrap full-height low-iron glazing, framing Biscayne Bay vistas
              alongside honed silver limestone, Nordic oak, and anodized marine steel detailing.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-coolgrey-200">
              <div>
                <div className="flex items-center gap-2 text-azure-500 mb-2">
                  <Layers className="h-4 w-4" />
                  <span className="text-[10px] tracking-[0.22em] uppercase font-medium">
                    22 Levels
                  </span>
                </div>
                <p className="font-serif text-2xl text-navy-900">64 Private Homes</p>
                <p className="text-xs text-coolgrey-500 mt-1">
                  Only 2 to 3 corner-oriented residences per floor.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-azure-500 mb-2">
                  <Compass className="h-4 w-4" />
                  <span className="text-[10px] tracking-[0.22em] uppercase font-medium">
                    10&apos;–12&apos;6&quot; Ceilings
                  </span>
                </div>
                <p className="font-serif text-2xl text-navy-900">Dual Exposure</p>
                <p className="text-xs text-coolgrey-500 mt-1">
                  Uninterrupted bay sunrise and coral skyline sunset terraces.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-azure-500 mb-2">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="text-[10px] tracking-[0.22em] uppercase font-medium">
                    Private Podium
                  </span>
                </div>
                <p className="font-serif text-2xl text-navy-900">Resort Sanctuary</p>
                <p className="text-xs text-coolgrey-500 mt-1">
                  Lap pool deck, wellness spa, and 24-hour concierge arrival.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onExploreResidences}
                className="group inline-flex items-center gap-3 border-b border-navy-900 pb-2 text-xs font-medium tracking-[0.22em] uppercase text-navy-900 hover:text-azure-500 hover:border-azure-500 transition-colors"
              >
                Explore the 3D Tower &amp; Floor Plates
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function LocationSection({ onBookViewing }: { onBookViewing: () => void }) {
  return (
    <section
      id="location"
      className="relative bg-navy-900 text-porcelain-100 py-24 md:py-32 border-t border-navy-800"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-azure-300">
              05 · Coral Quay, Biscayne Bay
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light leading-[1.12]">
              A Quiet Peninsula Surrounded by Water &amp; Palms.
            </h2>
            <p className="text-base text-coolgrey-300 font-light leading-relaxed">
              Positioned at 480 Mirage Promenade, Coral Quay offers immediate yacht marina
              access, waterfront promenade walks beneath mature royal palms, and effortless
              proximity to fine dining, cultural galleries, and private aviation terminals.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-navy-700">
              <div>
                <p className="font-mono text-xs text-azure-300">02 MIN</p>
                <p className="text-sm text-porcelain-100 mt-1">Coral Quay Deepwater Marina</p>
              </div>
              <div>
                <p className="font-mono text-xs text-azure-300">08 MIN</p>
                <p className="text-sm text-porcelain-100 mt-1">Design &amp; Arts District</p>
              </div>
              <div>
                <p className="font-mono text-xs text-azure-300">12 MIN</p>
                <p className="text-sm text-porcelain-100 mt-1">Financial Brickell Corridor</p>
              </div>
              <div>
                <p className="font-mono text-xs text-azure-300">18 MIN</p>
                <p className="text-sm text-porcelain-100 mt-1">Private Executive Terminal</p>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={onBookViewing}
                className="px-7 py-3.5 bg-azure-500 text-porcelain-50 text-xs font-medium tracking-[0.22em] uppercase hover:bg-azure-400 transition-colors"
              >
                Schedule Private Gallery Visit
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-navy-700 bg-navy-950 aspect-[16/10]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/waterfront-enclave.png"
                alt="Mirage Residences waterfront promenade and palm courtyard at twilight"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-950/90 to-transparent p-6">
                <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-azure-300">
                  480 Mirage Promenade · Biscayne Waterfront
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
