'use client';

import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Compass,
  Eye,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import type { ApartmentUnit, RoomSpec } from '@/types/residence';
import { describeDoorArc, FLOOR_PLAN_LAYOUTS, PlanRoomPolygon } from './floorPlanLayouts';

interface FloorPlanViewerProps {
  apartment: ApartmentUnit;
  onBackToFloor: () => void;
  onOpenVirtualTour: () => void;
  onBookViewingForUnit: (apartment: ApartmentUnit) => void;
}

const SURFACE_FILLS: Record<PlanRoomPolygon['surface'], string> = {
  travertine: '#F4F7FB',
  oak: '#EBF1F7',
  wet: '#E1EAF3',
  terrace: '#E3EBF3',
  corridor: '#E8EFF7',
};

function renderRoomFurniture(room: PlanRoomPolygon) {
  const cx = room.x + room.w / 2;
  const cy = room.y + room.h / 2;

  if (room.roomId === 'living') {
    return (
      <g stroke="#566980" strokeWidth="1.2" fill="#F9FBFD" opacity="0.92">
        <rect x={room.x + 28} y={room.y + 30} width={room.w - 56} height={38} rx="2" />
        <rect x={room.x + 28} y={room.y + 30} width={36} height={82} rx="2" />
        <rect x={cx - 28} y={cy + 6} width={72} height={34} rx="2" fill="#E3ECF5" />
      </g>
    );
  }

  if (room.roomId === 'dining') {
    return (
      <g stroke="#566980" strokeWidth="1.2" fill="#F9FBFD" opacity="0.92">
        <rect x={cx - 46} y={cy - 22} width={92} height={44} rx="2" fill="#E3ECF5" />
        {[-30, 0, 30].map((dx) => (
          <React.Fragment key={dx}>
            <rect x={cx + dx - 8} y={cy - 32} width={16} height={8} rx="1" />
            <rect x={cx + dx - 8} y={cy + 24} width={16} height={8} rx="1" />
          </React.Fragment>
        ))}
      </g>
    );
  }

  if (room.roomId === 'kitchen') {
    return (
      <g stroke="#4E6178" strokeWidth="1.2" fill="#EEF4FA" opacity="0.94">
        <rect x={room.x + 12} y={room.y + 10} width={room.w - 24} height={26} />
        <rect x={cx - 56} y={cy + 6} width={112} height={36} fill="#DCE6F2" />
        <rect x={cx - 20} y={cy + 15} width={28} height={18} fill="#F9FBFD" />
      </g>
    );
  }

  if (room.roomId === 'master-bed' || room.roomId.startsWith('bed-')) {
    const bedW = Math.min(82, room.w * 0.44);
    const bedH = Math.min(76, room.h * 0.5);
    return (
      <g stroke="#566980" strokeWidth="1.2" fill="#F9FBFD" opacity="0.92">
        <rect x={cx - bedW / 2} y={room.y + 14} width={bedW} height={bedH} rx="2" />
        <rect x={cx - bedW / 2 + 6} y={room.y + 18} width={bedW / 2 - 9} height={14} rx="1" fill="#E3ECF5" />
        <rect x={cx + 3} y={room.y + 18} width={bedW / 2 - 9} height={14} rx="1" fill="#E3ECF5" />
        <rect x={cx - bedW / 2 - 20} y={room.y + 14} width={15} height={15} />
        <rect x={cx + bedW / 2 + 5} y={room.y + 14} width={15} height={15} />
      </g>
    );
  }

  if (room.roomId === 'master-bath' || room.roomId.startsWith('bath-')) {
    return (
      <g stroke="#566980" strokeWidth="1.1" fill="#F9FBFD" opacity="0.92">
        <rect x={room.x + 10} y={room.y + 10} width={Math.min(54, room.w * 0.42)} height={20} />
        {room.w > 110 && (
          <rect
            x={room.x + room.w - 58}
            y={room.y + room.h - 36}
            width={46}
            height={24}
            rx="10"
          />
        )}
      </g>
    );
  }

  if (room.roomId.startsWith('balcony-')) {
    return (
      <g stroke="#2E6495" strokeWidth="0.9" fill="#F9FBFD" opacity="0.78">
        <circle cx={room.x + 56} cy={cy} r={14} />
        <rect x={room.x + 82} y={cy - 14} width={34} height={28} rx="2" />
        {room.w > 320 && (
          <>
            <rect x={cx + 40} y={cy - 18} width={54} height={36} rx="2" />
            <circle cx={room.x + room.w - 44} cy={cy} r={12} fill="#D5E7DE" stroke="#3F6B59" />
          </>
        )}
      </g>
    );
  }

  return null;
}

export function FloorPlanViewer({
  apartment,
  onBackToFloor,
  onOpenVirtualTour,
  onBookViewingForUnit,
}: FloorPlanViewerProps) {
  const plan = FLOOR_PLAN_LAYOUTS[apartment.layoutVariant];
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [hoveredRoomId, setHoveredRoomId] = useState<string | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const dragStart = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const activeRoomId = hoveredRoomId ?? selectedRoomId;
  const activeRoomSpec: RoomSpec | undefined = apartment.rooms.find(
    (r) => r.id === activeRoomId
  );

  const handleZoomIn = () => setZoom((z) => Math.min(2.4, Number((z + 0.25).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))));
  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelectedRoomId(null);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsPanning(true);
    dragStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPanning || !dragStart.current) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setPan({ x: dragStart.current.panX + dx, y: dragStart.current.panY + dy });
  };

  const handlePointerUp = () => {
    setIsPanning(false);
    dragStart.current = null;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.15 : -0.15;
    setZoom((z) => Math.min(2.4, Math.max(0.75, Number((z + delta).toFixed(2)))));
  };

  return (
    <section
      id="floor-plan"
      className="relative bg-porcelain-200 text-navy-900 border-t border-coolgrey-300 py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Top Breadcrumb */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <button
                type="button"
                onClick={onBackToFloor}
                className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.22em] uppercase text-coolgrey-500 hover:text-navy-900 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Floor Cutaway
              </button>
              <span className="text-coolgrey-300">/</span>
              <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-azure-500">
                04 · Architectural Floor Plan
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-navy-900">
              Residence {apartment.unitCode} — {apartment.type}
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenVirtualTour}
            className="inline-flex items-center gap-2.5 self-start md:self-auto border border-navy-900 bg-porcelain-50 px-5 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-navy-900 hover:bg-navy-900 hover:text-porcelain-50 transition-colors"
          >
            <Eye className="h-4 w-4 text-azure-500" />
            Explore 360° Interior Tour
          </button>
        </div>

        {/* Interactive Floor Plan + Specification Rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-coolgrey-300 bg-porcelain-50">
          <div className="lg:col-span-8 flex flex-col border-b lg:border-b-0 lg:border-r border-coolgrey-300">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-coolgrey-200 bg-porcelain-100 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-[0.2em] uppercase text-azure-600">
                  <Compass className="h-3.5 w-3.5" />
                  {plan.orientationLabel}
                </span>
                <span className="hidden sm:inline text-coolgrey-300">|</span>
                <span className="hidden sm:inline text-[11px] text-coolgrey-500">
                  Drag to pan · Hover or tap any room for finishes
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  className="p-2 border border-coolgrey-300 bg-porcelain-50 text-navy-800 hover:bg-porcelain-200 transition-colors"
                  aria-label="Zoom out floor plan"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[54px] text-center font-mono text-[11px] text-navy-800">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  className="p-2 border border-coolgrey-300 bg-porcelain-50 text-navy-800 hover:bg-porcelain-200 transition-colors"
                  aria-label="Zoom in floor plan"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  className="ml-1 inline-flex items-center gap-1.5 px-3 py-2 border border-coolgrey-300 bg-porcelain-50 text-[10px] font-mono uppercase tracking-wider text-navy-800 hover:bg-porcelain-200 transition-colors"
                  aria-label="Reset floor plan view"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>
            </div>

            {/* Pan/Zoom Viewport */}
            <div
              className={`relative h-[380px] sm:h-[480px] lg:h-[520px] overflow-hidden bg-[#F7FAFD] select-none ${
                isPanning ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              onWheel={handleWheel}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #D8E3EE 1px, transparent 1px), linear-gradient(to bottom, #D8E3EE 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
              />

              <div
                className="flex h-full w-full items-center justify-center transition-transform duration-75 ease-out"
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                }}
              >
                <svg
                  viewBox={`0 0 ${plan.viewBoxWidth} ${plan.viewBoxHeight}`}
                  className="h-full w-full max-h-full max-w-full p-3 md:p-6"
                  role="img"
                  aria-label={`Architectural floor plan for Residence ${apartment.unitCode}`}
                >
                  {plan.rooms.map((room) => {
                    const isActive = activeRoomId === room.roomId;
                    return (
                      <g
                        key={room.roomId}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredRoomId(room.roomId)}
                        onMouseLeave={() => setHoveredRoomId(null)}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedRoomId((prev) =>
                            prev === room.roomId ? null : room.roomId
                          );
                        }}
                      >
                        <rect
                          x={room.x}
                          y={room.y}
                          width={room.w}
                          height={room.h}
                          fill={isActive ? '#CBE0F5' : SURFACE_FILLS[room.surface]}
                          stroke={isActive ? '#2E6495' : '#BDCDDF'}
                          strokeWidth={isActive ? 2 : 0.75}
                        />
                        {renderRoomFurniture(room)}
                        <text
                          x={room.x + room.w / 2}
                          y={room.y + room.h / 2 - 4}
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="600"
                          letterSpacing="1.1"
                          fill="#0C1625"
                        >
                          {room.label}
                        </text>
                        <text
                          x={room.x + room.w / 2}
                          y={room.y + room.h / 2 + 11}
                          textAnchor="middle"
                          fontSize="8.5"
                          fill="#4E6178"
                        >
                          {room.dimensions}
                        </text>
                      </g>
                    );
                  })}

                  {plan.doors.map((door, idx) => (
                    <path
                      key={idx}
                      d={describeDoorArc(
                        door.cx,
                        door.cy,
                        door.r,
                        door.startAngle,
                        door.endAngle
                      )}
                      fill="none"
                      stroke="#2E6495"
                      strokeWidth="0.9"
                      strokeDasharray="3 2"
                    />
                  ))}

                  {plan.walls.map((wall, idx) => {
                    if (wall.kind === 'glazing') {
                      return (
                        <g key={idx}>
                          <line
                            x1={wall.x1}
                            y1={wall.y1}
                            x2={wall.x2}
                            y2={wall.y2}
                            stroke="#152336"
                            strokeWidth="4.5"
                          />
                          <line
                            x1={wall.x1}
                            y1={wall.y1}
                            x2={wall.x2}
                            y2={wall.y2}
                            stroke="#7CB2DE"
                            strokeWidth="1.7"
                          />
                        </g>
                      );
                    }
                    return (
                      <line
                        key={idx}
                        x1={wall.x1}
                        y1={wall.y1}
                        x2={wall.x2}
                        y2={wall.y2}
                        stroke="#0C1625"
                        strokeWidth={wall.kind === 'exterior' ? 6.5 : 3.2}
                        strokeLinecap="square"
                      />
                    );
                  })}

                  <g transform="translate(70, 582)">
                    <line x1="0" y1="0" x2="120" y2="0" stroke="#0C1625" strokeWidth="1.5" />
                    <line x1="0" y1="-4" x2="0" y2="4" stroke="#0C1625" strokeWidth="1.5" />
                    <line x1="60" y1="-3" x2="60" y2="3" stroke="#0C1625" strokeWidth="1" />
                    <line x1="120" y1="-4" x2="120" y2="4" stroke="#0C1625" strokeWidth="1.5" />
                    <text x="0" y="14" fontSize="8" fill="#4E6178">
                      0 FT
                    </text>
                    <text x="54" y="14" fontSize="8" fill="#4E6178">
                      10
                    </text>
                    <text x="110" y="14" fontSize="8" fill="#4E6178">
                      20 FT
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            <div className="border-t border-coolgrey-200 bg-porcelain-100 px-5 py-3.5 min-h-[58px] flex items-center justify-between gap-4">
              {activeRoomSpec ? (
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-azure-600">
                    Selected Room · {activeRoomSpec.dimensions} ({activeRoomSpec.areaSqFt} sq.
                    ft.)
                  </span>
                  <p className="text-xs font-medium text-navy-900">
                    {activeRoomSpec.label} —{' '}
                    <span className="font-normal text-navy-700">{activeRoomSpec.finish}</span>
                  </p>
                </div>
              ) : (
                <p className="text-xs text-coolgrey-500">
                  Hover or select any room on the drawing to inspect exact dimensions and interior
                  finish specifications.
                </p>
              )}
            </div>
          </div>

          {/* Right Panel: Full Residence Specifications */}
          <div className="lg:col-span-4 flex flex-col justify-between p-6 md:p-8 bg-porcelain-50">
            <div>
              <div className="flex items-center justify-between border-b border-coolgrey-200 pb-4">
                <div>
                  <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-azure-600">
                    Residence Specifications
                  </p>
                  <h3 className="mt-1 font-serif text-3xl font-light text-navy-900">
                    Unit {apartment.unitCode}
                  </h3>
                </div>
                <span
                  className={`px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] ${
                    apartment.status === 'Available'
                      ? 'bg-azure-500/15 text-azure-600 border border-azure-400/50'
                      : 'bg-coolgrey-200 text-coolgrey-500'
                  }`}
                >
                  {apartment.status}
                </span>
              </div>

              <dl className="divide-y divide-coolgrey-200 text-sm">
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[11px] font-mono uppercase tracking-[0.16em] text-coolgrey-500">
                    Apartment Number
                  </dt>
                  <dd className="font-medium text-navy-900">{apartment.unitCode}</dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[11px] font-mono uppercase tracking-[0.16em] text-coolgrey-500">
                    Floor
                  </dt>
                  <dd className="font-medium text-navy-900">{apartment.floorLabel}</dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[11px] font-mono uppercase tracking-[0.16em] text-coolgrey-500">
                    Total Area
                  </dt>
                  <dd className="font-medium text-navy-900 flex items-center gap-1.5">
                    <Maximize2 className="h-3.5 w-3.5 text-azure-500" />
                    {apartment.areaFormatted}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[11px] font-mono uppercase tracking-[0.16em] text-coolgrey-500">
                    Bedrooms
                  </dt>
                  <dd className="font-medium text-navy-900">{apartment.bedrooms}</dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[11px] font-mono uppercase tracking-[0.16em] text-coolgrey-500">
                    Bathrooms
                  </dt>
                  <dd className="font-medium text-navy-900">{apartment.bathrooms}</dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[11px] font-mono uppercase tracking-[0.16em] text-coolgrey-500">
                    Balconies
                  </dt>
                  <dd className="font-medium text-navy-900">{apartment.balconies}</dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[11px] font-mono uppercase tracking-[0.16em] text-coolgrey-500">
                    Ceiling Height
                  </dt>
                  <dd className="font-medium text-navy-900">{apartment.ceilingHeight}</dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[11px] font-mono uppercase tracking-[0.16em] text-coolgrey-500">
                    Availability
                  </dt>
                  <dd className="font-medium text-navy-900">{apartment.status}</dd>
                </div>
              </dl>

              <div className="mt-5 pt-4 border-t border-coolgrey-200">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-coolgrey-500 mb-2.5">
                  Architectural Features
                </p>
                <div className="flex flex-wrap gap-2">
                  {apartment.highlights.map((item) => (
                    <span
                      key={item}
                      className="border border-coolgrey-200 bg-porcelain-100 px-2.5 py-1 text-[11px] text-navy-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => onBookViewingForUnit(apartment)}
                className="flex w-full items-center justify-center gap-3 bg-navy-900 px-6 py-4 text-xs font-medium tracking-[0.22em] uppercase text-porcelain-50 hover:bg-azure-500 transition-colors"
              >
                <Calendar className="h-4 w-4 text-azure-300" />
                <span>BOOK A VIEWING</span>
              </button>
              <button
                type="button"
                onClick={onOpenVirtualTour}
                className="flex w-full items-center justify-center gap-3 border border-navy-900 px-6 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-navy-900 hover:bg-porcelain-200 transition-colors"
              >
                <Eye className="h-4 w-4 text-azure-500" />
                <span>LAUNCH 360° TOUR</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
