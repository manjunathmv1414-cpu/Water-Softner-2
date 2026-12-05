import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SITE_IMAGES, WATER_CONCERNS, type ServiceOption } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface WaterProblemSectionProps {
  onSelectService: (service: ServiceOption, note?: string) => void;
}

export function WaterProblemSection({ onSelectService }: WaterProblemSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeConcern = WATER_CONCERNS[activeIndex];

  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-[#FDFCDC] text-[#000814] border-b border-[#003566]/10 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Intro Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#003566] mb-3">
              Why Routine Care Matters
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#003566] text-balance">
              Your Water Softener Works Every Day.{' '}
              <span className="font-editorial italic font-medium text-[#000814]">
                Give It the Care It Needs.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base text-[#001D3D]/80 leading-relaxed max-w-md lg:ml-auto">
              Borewell and municipal feed water across Bangalore carries dissolved minerals,
              sediment, and pressure fluctuations that gradually tax valves, brine tanks, and
              ion-exchange resin beds.
            </p>
          </div>
        </div>

        {/* Asymmetrical Split-Screen Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Large Editorial Image with Restrained Technical Annotations */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="relative rounded-xl overflow-hidden bg-[#001D3D] flex-1 min-h-[380px] lg:min-h-[540px]">
              <ResilientImage
                src={SITE_IMAGES.installedSystem}
                alt="Professionally installed residential water softener mineral tank and salt brine tank with aligned CPVC plumbing"
                fallbackTitle="Residential Water Softener Installation"
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />

              {/* Subtle bottom scrim for architectural technical caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#000814]/90 via-[#000814]/55 to-transparent p-6 sm:p-7">
                <div className="flex items-end justify-between gap-4 border-t border-white/15 pt-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#FFD60A] font-semibold">
                      Inspection Focus · {activeConcern.number}
                    </p>
                    <p className="font-display text-base sm:text-lg font-bold text-[#FDFCDC] mt-0.5">
                      {activeConcern.annotation}
                    </p>
                  </div>
                  <span className="text-xs text-[#FDFCDC]/75 text-right max-w-[180px] hidden sm:block">
                    Inlet bypass, digital valve & brine interface
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Structured Editorial Concerns Index (No card boxes, clean hairline rhythm) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="divide-y divide-[#003566]/15 border-t border-b border-[#003566]/15">
              {WATER_CONCERNS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left py-4 sm:py-5 transition-colors duration-150 cursor-pointer group ${
                      isActive ? 'bg-[#F4F2C8]/75 px-4 -mx-4 rounded-md' : 'px-0'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-5">
                      <span
                        className={`font-display text-xs font-bold tabular-nums shrink-0 ${
                          isActive ? 'text-[#003566]' : 'text-[#003566]/45'
                        }`}
                      >
                        {item.number}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-display text-base sm:text-lg font-bold text-[#000814] group-hover:text-[#003566] transition-colors">
                            {item.title}
                          </h3>
                          <span className="text-xs text-[#003566]/70 hidden sm:inline shrink-0">
                            {item.annotation}
                          </span>
                        </div>
                        <p className="text-sm text-[#001D3D]/78 mt-1.5 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#001D3D]/75 max-w-sm">
                Early technical inspection helps identify worn components before hardness returns
                across your plumbing lines.
              </p>
              <button
                type="button"
                onClick={() =>
                  onSelectService(
                    'General Inspection',
                    `Concern noted: ${activeConcern.title}`
                  )
                }
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#003566] hover:bg-[#001D3D] text-[#FDFCDC] font-display font-bold text-sm rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003566]"
              >
                <span>Get Your System Checked</span>
                <ArrowRight className="w-4 h-4 text-[#FFD60A]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
