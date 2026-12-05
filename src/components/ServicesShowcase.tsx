import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SITE_IMAGES, type ServiceOption } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface ServicesShowcaseProps {
  onSelectService: (service: ServiceOption, note?: string) => void;
}

const INSTALL_CALLOUTS = [
  {
    id: 'valve',
    label: 'Control Valve',
    x: '37%',
    y: '28%',
    detail: 'Digital or manual multi-port valve configured for your water volume and hardness.',
  },
  {
    id: 'inlet',
    label: 'Inlet & Outlet Bypass',
    x: '70%',
    y: '31%',
    detail: 'Precision isolation valves and bypass piping for convenient maintenance access.',
  },
  {
    id: 'vessel',
    label: 'FRP Pressure Vessel',
    x: '37%',
    y: '58%',
    detail: 'Levelled floor mounting with correct media bed sizing and riser alignment.',
  },
  {
    id: 'brine',
    label: 'Brine Tank Interface',
    x: '52%',
    y: '68%',
    detail: 'Secured brine draw tubing and clean salt-cabinet placement with overflow check.',
  },
];

export function ServicesShowcase({ onSelectService }: ServicesShowcaseProps) {
  const [activeCallout, setActiveCallout] = useState(INSTALL_CALLOUTS[0]);

  return (
    <section id="services" className="bg-[#FDFCDC] text-[#000814] scroll-mt-16">
      {/* Section Heading Band */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 lg:pt-28 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[#003566]/15 pb-10">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#003566] mb-3">
              Specialist Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#003566] text-balance">
              Complete Water Softener Care.{' '}
              <span className="font-editorial italic font-medium text-[#000814]">
                From Installation to Repairs.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm sm:text-base text-[#001D3D]/75 leading-relaxed">
              Four focused service disciplines structured around how water softening systems
              actually operate in Bangalore homes and commercial facilities.
            </p>
          </div>
        </div>
      </div>

      {/* SERVICE 01 — Water Softener Installation: Architectural Photo + Interactive Technical Callouts */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-20 lg:pb-28">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-xl overflow-hidden bg-[#001D3D] aspect-[4/3]">
              <ResilientImage
                src={SITE_IMAGES.installedSystem}
                alt="Water softener installation showing FRP mineral vessel, brine tank, inlet and outlet connections, and control valve"
                fallbackTitle="Water Softener Installation"
                className="w-full h-full object-cover"
              />

              {/* Interactive Technical Callout Pins */}
              {INSTALL_CALLOUTS.map((callout) => {
                const selected = activeCallout.id === callout.id;
                return (
                  <button
                    key={callout.id}
                    type="button"
                    style={{ left: callout.x, top: callout.y }}
                    onClick={() => setActiveCallout(callout)}
                    onMouseEnter={() => setActiveCallout(callout)}
                    aria-label={`Inspect ${callout.label}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFD60A] ${
                      selected
                        ? 'bg-[#FFD60A] text-[#000814] scale-110 shadow-lg'
                        : 'bg-[#001D3D]/85 text-[#FDFCDC] border border-[#FFD60A]/70 hover:scale-105'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-current" />
                  </button>
                );
              })}

              {/* Selected Callout Caption Bar */}
              <div className="absolute inset-x-4 bottom-4 rounded-lg bg-[#000814]/90 backdrop-blur-sm px-4 py-3 text-[#FDFCDC] border border-white/10">
                <p className="text-xs font-display font-bold text-[#FFD60A]">
                  {activeCallout.label}
                </p>
                <p className="text-xs text-[#FDFCDC]/85 mt-0.5 leading-relaxed">
                  {activeCallout.detail}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 text-xs font-semibold text-[#003566]">
              <span className="font-display text-3xl font-extrabold tabular-nums text-[#003566]">
                01
              </span>
              <span aria-hidden="true" className="h-px w-10 bg-[#003566]/30" />
              <span className="uppercase tracking-[0.14em]">System Setup & Commissioning</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#000814] tracking-tight">
              Water Softener Installation
            </h3>

            <p className="text-base text-[#001D3D]/82 leading-relaxed">
              Professional installation of water softener systems with attention to system
              configuration, plumbing connections, control settings, and operating requirements.
            </p>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-[#003566]/15 text-sm text-[#001D3D]/85">
              <span>Inlet & outlet alignment</span>
              <span>Bypass manifold setup</span>
              <span>Drain & brine routing</span>
              <span>Initial valve programming</span>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectService('Water Softener Installation')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#003566] hover:bg-[#001D3D] text-[#FDFCDC] font-display font-bold text-sm rounded-md transition-colors duration-150 cursor-pointer"
              >
                <span>Explore Installation</span>
                <ArrowRight className="w-4 h-4 text-[#FFD60A]" />
              </button>
            </div>
          </div>
        </motion.article>
      </div>

      {/* SERVICE 02 — Routine Maintenance: Reversed Editorial Layout with Overlapping Frame */}
      <div className="border-t border-[#003566]/12 bg-[#F4F2C8]/45 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          >
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
              <div className="flex items-center gap-3 text-xs font-semibold text-[#003566]">
                <span className="font-display text-3xl font-extrabold tabular-nums text-[#003566]">
                  02
                </span>
                <span aria-hidden="true" className="h-px w-10 bg-[#003566]/30" />
                <span className="uppercase tracking-[0.14em]">Scheduled Preventive Care</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#000814] tracking-tight">
                Routine Maintenance
              </h3>

              <p className="text-base text-[#001D3D]/82 leading-relaxed">
                Regular water softener servicing to inspect system operation, regeneration settings,
                salt levels, brine tank condition, and essential components.
              </p>

              <p className="font-editorial italic text-lg text-[#003566] leading-snug pt-2">
                &ldquo;Consistent maintenance keeps regeneration cycles accurate and helps prevent
                salt bridging before it interrupts softened water flow.&rdquo;
              </p>

              <ul className="space-y-2.5 pt-4 border-t border-[#003566]/15 text-sm text-[#001D3D]/85">
                <li className="flex items-center justify-between">
                  <span>Water hardness verification</span>
                  <span className="text-xs text-[#003566]/70">Raw & treated</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Brine tank cleaning & salt review</span>
                  <span className="text-xs text-[#003566]/70">Bridge & mush check</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Regeneration timer & meter audit</span>
                  <span className="text-xs text-[#003566]/70">Cycle calibration</span>
                </li>
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService('Routine Maintenance')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#003566] hover:bg-[#001D3D] text-[#FDFCDC] font-display font-bold text-sm rounded-md transition-colors duration-150 cursor-pointer"
                >
                  <span>Schedule Maintenance</span>
                  <ArrowRight className="w-4 h-4 text-[#FFD60A]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative">
                {/* Architectural offset backing */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -right-4 -bottom-4 w-3/4 h-3/4 rounded-xl bg-[#003566]"
                />
                <div className="relative rounded-xl overflow-hidden bg-[#001D3D] aspect-[4/3] shadow-xl shadow-[#001D3D]/15">
                  <ResilientImage
                    src={SITE_IMAGES.technicianService}
                    alt="Water softener technician inspecting digital control settings and testing water sample clarity"
                    fallbackTitle="Routine Maintenance Servicing"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* SERVICE 03 — Resin Media Replacement: Full-Width Midnight Navy Editorial Spotlight */}
      <div className="bg-[#001D3D] text-[#FDFCDC] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-white/12 bg-[#000814] aspect-[4/3]">
                <ResilientImage
                  src={SITE_IMAGES.resinCloseup}
                  alt="Macro close-up of golden cation-exchange resin media beads in clear water next to a vessel union"
                  fallbackTitle="Ion-Exchange Resin Media"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3 text-xs font-semibold text-[#FFD60A]">
                <span className="font-display text-3xl font-extrabold tabular-nums">03</span>
                <span aria-hidden="true" className="h-px w-10 bg-[#FFD60A]/45" />
                <span className="uppercase tracking-[0.14em] text-[#FDFCDC]/80">
                  Ion-Exchange Core Care
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#FDFCDC] tracking-tight text-balance">
                Resin Media Replacement
              </h3>

              <p className="text-base sm:text-lg text-[#FDFCDC]/82 leading-relaxed">
                Inspection and replacement of exhausted or deteriorated resin media when required to
                support effective water-softening performance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-white/15">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#FFD60A]">
                    When Media Needs Attention
                  </h4>
                  <p className="text-sm text-[#FDFCDC]/75 mt-1.5 leading-relaxed">
                    Hard water returning soon after regeneration, silt or iron fouling, or broken
                    resin beads reducing pressure.
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#FFD60A]">
                    Controlled Vessel Re-Bedding
                  </h4>
                  <p className="text-sm text-[#FDFCDC]/75 mt-1.5 leading-relaxed">
                    Safe extraction of exhausted resin, riser and distributor check, fresh media
                    loading, and post-change flush.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService('Resin Media Replacement')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FFD60A] hover:bg-[#FFC300] text-[#000814] font-display font-bold text-sm rounded-md transition-colors duration-150 cursor-pointer"
                >
                  <span>Request Resin Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* SERVICE 04 — Valve or Tank Repairs: Asymmetric Technical Engineering Layout */}
      <div className="bg-[#FDFCDC] text-[#000814] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3 text-xs font-semibold text-[#003566]">
                <span className="font-display text-3xl font-extrabold tabular-nums">04</span>
                <span aria-hidden="true" className="h-px w-10 bg-[#003566]/30" />
                <span className="uppercase tracking-[0.14em]">Mechanical Diagnostics</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#000814] tracking-tight">
                Valve or Tank Repairs
              </h3>

              <p className="text-base text-[#001D3D]/82 leading-relaxed">
                Professional inspection and repair of faulty control valves, tank connections,
                fittings, pumps, and other serviceable components.
              </p>

              {/* Compact Horizontal Component Ledger */}
              <div className="divide-y divide-[#003566]/15 border-t border-b border-[#003566]/15">
                {[
                  {
                    part: 'Multi-Port Control Valves',
                    scope: 'Pistons, seal-and-spacer stacks, motors, and brine injectors',
                  },
                  {
                    part: 'Tank Connections & Risers',
                    scope: 'Vessel neck O-rings, bypass unions, and adapter assemblies',
                  },
                  {
                    part: 'Piping Fittings & Pumps',
                    scope: 'Leak tracing on manifolds, pressure gauges, and feed pumps',
                  },
                ].map((row) => (
                  <div key={row.part} className="py-3.5">
                    <p className="font-display text-sm font-bold text-[#003566]">{row.part}</p>
                    <p className="text-xs sm:text-sm text-[#001D3D]/75 mt-0.5">{row.scope}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService('Valve or Tank Repairs')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#003566] hover:bg-[#001D3D] text-[#FDFCDC] font-display font-bold text-sm rounded-md transition-colors duration-150 cursor-pointer"
                >
                  <span>Book a Repair</span>
                  <ArrowRight className="w-4 h-4 text-[#FFD60A]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl overflow-hidden bg-[#001D3D] aspect-[4/3]">
                <ResilientImage
                  src={SITE_IMAGES.valveRepair}
                  alt="Technician calibrating a water softener control valve assembly with brass unions and pressure gauge"
                  fallbackTitle="Control Valve & Tank Repairs"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
