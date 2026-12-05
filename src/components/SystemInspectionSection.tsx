import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import {
  INSPECTION_MODULES,
  type InspectionModule,
  type ServiceOption,
} from '../data/siteContent';

interface SystemInspectionSectionProps {
  onBookInspection: (service: ServiceOption, note?: string) => void;
}

export function SystemInspectionSection({ onBookInspection }: SystemInspectionSectionProps) {
  const [selectedId, setSelectedId] = useState<InspectionModule['id']>('hardness');
  const activeModule =
    INSPECTION_MODULES.find((m) => m.id === selectedId) || INSPECTION_MODULES[0];

  return (
    <section className="py-20 lg:py-28 bg-[#001D3D] text-[#FDFCDC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD60A] mb-3">
              Standard Service Scope
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#FDFCDC] text-balance">
              More Than a Basic Check.{' '}
              <span className="font-editorial italic font-medium text-[#FFD60A]">
                A Complete System Inspection.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#FDFCDC]/78 leading-relaxed max-w-md lg:ml-auto">
              Select or hover any component group below—or tap directly on the system cutaway—to
              see what our technicians inspect during a professional service visit.
            </p>
          </div>
        </div>

        {/* Category Selector Tabs (Works seamlessly on desktop hover/click & mobile touch) */}
        <div
          role="tablist"
          aria-label="Water softener inspection areas"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-10"
        >
          {INSPECTION_MODULES.map((mod) => {
            const isActive = mod.id === selectedId;
            return (
              <button
                key={mod.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedId(mod.id)}
                onMouseEnter={() => setSelectedId(mod.id)}
                className={`text-left px-4 py-3.5 rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFD60A] ${
                  isActive
                    ? 'bg-[#003566] border-[#FFD60A] text-[#FDFCDC]'
                    : 'bg-[#000814]/45 border-white/10 text-[#FDFCDC]/75 hover:border-white/30 hover:text-[#FDFCDC]'
                }`}
              >
                <span
                  className={`block font-display text-xs font-bold tabular-nums ${
                    isActive ? 'text-[#FFD60A]' : 'text-[#FDFCDC]/50'
                  }`}
                >
                  {mod.index}
                </span>
                <span className="block font-display text-sm font-bold mt-1 truncate">
                  {mod.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split: Precision Technical Cutaway Illustration + Live Inspection Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Interactive Architectural Cutaway SVG */}
          <div className="lg:col-span-7 rounded-xl bg-[#000814]/70 border border-white/12 p-4 sm:p-6 lg:p-8">
            <svg
              viewBox="0 0 560 400"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Interactive cutaway diagram of a water softener system showing pre-filter, control valve, resin vessel, brine tank, and plumbing lines"
            >
              {/* Subtle Engineering Grid */}
              <defs>
                <pattern id="softenerGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path
                    d="M 28 0 L 0 0 0 28"
                    fill="none"
                    stroke="rgba(253,252,220,0.05)"
                    strokeWidth="1"
                  />
                </pattern>
                <linearGradient id="resinGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFC300" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#B8860B" stopOpacity="0.68" />
                </linearGradient>
                <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#003566" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#001D3D" stopOpacity="0.95" />
                </linearGradient>
              </defs>
              <rect width="560" height="400" fill="url(#softenerGrid)" rx="8" />

              {/* Floor Baseline */}
              <line x1="36" y1="362" x2="524" y2="362" stroke="rgba(253,252,220,0.22)" strokeWidth="1.5" />

              {/* INLET PIPE & PRE-FILTER (Zone 4: Leaks & Repairs) */}
              <g
                onClick={() => setSelectedId('leaks')}
                className="cursor-pointer"
              >
                {/* Inlet header pipe */}
                <path
                  d="M 38 118 H 104 V 140 M 120 140 V 118 H 206"
                  fill="none"
                  stroke={selectedId === 'leaks' ? '#FFD60A' : 'rgba(253,252,220,0.55)'}
                  strokeWidth={selectedId === 'leaks' ? 4 : 3}
                  strokeLinecap="round"
                />
                {/* Animated flow indicator */}
                <path
                  d="M 42 118 H 198"
                  fill="none"
                  stroke={selectedId === 'leaks' ? '#FFD60A' : '#FFC300'}
                  strokeWidth="1.5"
                  strokeDasharray="6 10"
                  className="animate-dash-flow"
                  opacity={selectedId === 'leaks' ? 1 : 0.45}
                />
                {/* Pre-filter housing */}
                <rect
                  x="92"
                  y="140"
                  width="40"
                  height="96"
                  rx="8"
                  fill={selectedId === 'leaks' || selectedId === 'media' ? '#003566' : '#001D3D'}
                  stroke={selectedId === 'leaks' ? '#FFD60A' : 'rgba(253,252,220,0.45)'}
                  strokeWidth={selectedId === 'leaks' ? 2.5 : 1.5}
                />
                <rect
                  x="102"
                  y="152"
                  width="20"
                  height="72"
                  rx="3"
                  fill="rgba(253,252,220,0.12)"
                  stroke="rgba(253,252,220,0.25)"
                  strokeWidth="1"
                />
                {/* Pressure Gauge */}
                <circle
                  cx="72"
                  cy="92"
                  r="15"
                  fill="#001D3D"
                  stroke={selectedId === 'leaks' ? '#FFD60A' : 'rgba(253,252,220,0.5)'}
                  strokeWidth="1.8"
                />
                <line x1="72" y1="107" x2="72" y2="118" stroke="rgba(253,252,220,0.5)" strokeWidth="2" />
                <line x1="72" y1="92" x2="80" y2="85" stroke="#FFD60A" strokeWidth="1.8" strokeLinecap="round" />
                <text x="48" y="64" fill="rgba(253,252,220,0.65)" fontSize="10" fontWeight="600">
                  INLET &amp; BYPASS
                </text>
              </g>

              {/* OUTLET SOFT WATER LINE */}
              <g onClick={() => setSelectedId('leaks')} className="cursor-pointer">
                <path
                  d="M 290 112 H 352 V 76 H 516"
                  fill="none"
                  stroke={selectedId === 'leaks' || selectedId === 'hardness' ? '#FFD60A' : 'rgba(253,252,220,0.55)'}
                  strokeWidth={selectedId === 'leaks' ? 4 : 3}
                  strokeLinecap="round"
                />
                <path
                  d="M 294 112 H 352 V 76 H 512"
                  fill="none"
                  stroke="#FFD60A"
                  strokeWidth="1.5"
                  strokeDasharray="6 10"
                  className="animate-dash-flow"
                  opacity={selectedId === 'hardness' || selectedId === 'leaks' ? 1 : 0.4}
                />
                <text x="412" y="64" fill="rgba(253,252,220,0.65)" fontSize="10" fontWeight="600">
                  SOFTENED OUTLET
                </text>
              </g>

              {/* CONTROL VALVE HEAD (Zone 1: Hardness & Regeneration) */}
              <g
                onClick={() => setSelectedId('hardness')}
                className="cursor-pointer"
              >
                <rect
                  x="206"
                  y="78"
                  width="84"
                  height="52"
                  rx="8"
                  fill={selectedId === 'hardness' ? '#003566' : '#001D3D'}
                  stroke={selectedId === 'hardness' ? '#FFD60A' : 'rgba(253,252,220,0.55)'}
                  strokeWidth={selectedId === 'hardness' ? 2.5 : 1.5}
                />
                {/* Digital Display */}
                <rect
                  x="220"
                  y="90"
                  width="56"
                  height="22"
                  rx="3"
                  fill="#000814"
                  stroke={selectedId === 'hardness' ? '#FFD60A' : 'rgba(255,214,10,0.35)'}
                  strokeWidth="1"
                />
                <text
                  x="248"
                  y="105"
                  textAnchor="middle"
                  fill="#FFD60A"
                  fontSize="9"
                  fontWeight="700"
                >
                  REGEN AUTO
                </text>
                <text x="248" y="64" textAnchor="middle" fill="rgba(253,252,220,0.7)" fontSize="10" fontWeight="600">
                  CONTROL VALVE
                </text>
              </g>

              {/* FRP MINERAL VESSEL & RESIN BED (Zone 3: Media & Valves) */}
              <g
                onClick={() => setSelectedId('media')}
                className="cursor-pointer"
              >
                {/* Vessel Shell */}
                <rect
                  x="196"
                  y="142"
                  width="104"
                  height="214"
                  rx="34"
                  fill="url(#waterGrad)"
                  stroke={selectedId === 'media' ? '#FFD60A' : 'rgba(253,252,220,0.5)'}
                  strokeWidth={selectedId === 'media' ? 2.5 : 1.6}
                />
                {/* Vessel Collar */}
                <rect x="226" y="130" width="44" height="14" rx="3" fill="#003566" stroke="rgba(253,252,220,0.4)" />
                {/* Resin Media Layer */}
                <path
                  d="M 201 215 H 295 V 318 C 295 338 278 351 258 351 H 238 C 218 351 201 338 201 318 Z"
                  fill="url(#resinGrad)"
                  opacity={selectedId === 'media' ? 0.96 : 0.72}
                />
                {/* Underbed gravel support */}
                <path
                  d="M 206 328 H 290 C 287 343 274 351 258 351 H 238 C 222 351 209 343 206 328 Z"
                  fill="rgba(253,252,220,0.22)"
                />
                {/* Central Riser Tube */}
                <rect x="244" y="138" width="8" height="204" fill="#FDFCDC" opacity="0.72" />
                <text x="248" y="274" textAnchor="middle" fill="#000814" fontSize="10" fontWeight="800">
                  RESIN BED
                </text>
                <text x="248" y="382" textAnchor="middle" fill="rgba(253,252,220,0.7)" fontSize="10" fontWeight="600">
                  MINERAL VESSEL
                </text>
              </g>

              {/* BRINE DRAW TUBE */}
              <path
                d="M 290 120 H 336 V 208 H 374"
                fill="none"
                stroke={selectedId === 'brine' ? '#FFD60A' : 'rgba(253,252,220,0.4)'}
                strokeWidth={selectedId === 'brine' ? 2.6 : 1.6}
                strokeDasharray="5 5"
                className="animate-dash-flow"
              />

              {/* BRINE TANK & SALT CARE (Zone 2: Brine Tank & Salt) */}
              <g
                onClick={() => setSelectedId('brine')}
                className="cursor-pointer"
              >
                <rect
                  x="374"
                  y="186"
                  width="116"
                  height="174"
                  rx="12"
                  fill={selectedId === 'brine' ? '#003566' : '#001D3D'}
                  stroke={selectedId === 'brine' ? '#FFD60A' : 'rgba(253,252,220,0.45)'}
                  strokeWidth={selectedId === 'brine' ? 2.5 : 1.5}
                />
                {/* Lid */}
                <rect
                  x="368"
                  y="176"
                  width="128"
                  height="14"
                  rx="5"
                  fill="#003566"
                  stroke={selectedId === 'brine' ? '#FFD60A' : 'rgba(253,252,220,0.4)'}
                  strokeWidth="1.4"
                />
                {/* Brine Water Level */}
                <rect
                  x="380"
                  y="272"
                  width="104"
                  height="82"
                  rx="6"
                  fill="rgba(0, 53, 102, 0.85)"
                />
                {/* Salt Bed Texture */}
                <path
                  d="M 380 248 Q 408 242 432 248 T 484 246 V 354 H 380 Z"
                  fill="rgba(253,252,220,0.88)"
                  opacity={selectedId === 'brine' ? 0.95 : 0.72}
                />
                {/* Brine Well Pipe */}
                <rect
                  x="390"
                  y="196"
                  width="16"
                  height="156"
                  rx="3"
                  fill="#001D3D"
                  stroke="rgba(253,252,220,0.4)"
                  strokeWidth="1"
                />
                <text x="442" y="302" textAnchor="middle" fill="#001D3D" fontSize="10" fontWeight="800">
                  SALT &amp; BRINE
                </text>
                <text x="432" y="382" textAnchor="middle" fill="rgba(253,252,220,0.7)" fontSize="10" fontWeight="600">
                  BRINE TANK
                </text>
              </g>

              {/* Interactive Hotspot Indicators */}
              {INSPECTION_MODULES.map((mod) => {
                const isSelected = mod.id === selectedId;
                return (
                  <g
                    key={mod.id}
                    transform={`translate(${mod.calloutPosition.x}, ${mod.calloutPosition.y})`}
                    onClick={() => setSelectedId(mod.id)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle
                        r="18"
                        fill="none"
                        stroke="#FFD60A"
                        strokeWidth="1.5"
                        className="animate-ripple-ring"
                      />
                    )}
                    <circle
                      r={isSelected ? 12 : 10}
                      fill={isSelected ? '#FFD60A' : '#001D3D'}
                      stroke="#FFD60A"
                      strokeWidth="2"
                    />
                    <text
                      textAnchor="middle"
                      dy="3.5"
                      fill={isSelected ? '#000814' : '#FDFCDC'}
                      fontSize="9"
                      fontWeight="800"
                    >
                      {mod.index}
                    </text>
                  </g>
                );
              })}
            </svg>

            <p className="text-xs text-[#FDFCDC]/60 mt-3 text-center">
              Tap or click numbered nodes (01–04) on the diagram to inspect each subsystem.
            </p>
          </div>

          {/* Right: Active Inspection Scope Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div>
                  <p className="text-xs font-display font-bold uppercase tracking-[0.14em] text-[#FFD60A]">
                    Inspection Module {activeModule.index}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#FDFCDC] mt-1.5">
                    {activeModule.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#FDFCDC]/80 mt-3 leading-relaxed">
                    {activeModule.summary}
                  </p>
                </div>

                {/* Structured Checklist */}
                <ul className="divide-y divide-white/10 border-t border-b border-white/12">
                  {activeModule.checks.map((check) => (
                    <li key={check} className="py-3.5 flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#FFD60A] shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span className="text-sm text-[#FDFCDC]/90">{check}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-[#FDFCDC]/65 leading-relaxed">
                  {activeModule.technicalNote}
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onBookInspection(
                        'General Inspection',
                        `Interested in complete system inspection (focus: ${activeModule.title})`
                      )
                    }
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FFD60A] hover:bg-[#FFC300] text-[#000814] font-display font-bold text-sm rounded-md transition-colors duration-150 cursor-pointer"
                  >
                    <span>Book a Complete System Inspection</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
