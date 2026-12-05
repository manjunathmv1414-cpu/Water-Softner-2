import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SITE_IMAGES, type ServiceOption } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface SpacesSolutionsSectionProps {
  onDiscussRequirements: (service: ServiceOption, note: string) => void;
}

const RESIDENTIAL_SPACES = [
  'Independent houses',
  'Apartments',
  'Villas',
  'Residential buildings',
];

const COMMERCIAL_SPACES = [
  'Hotels',
  'Restaurants',
  'Offices',
  'Commercial buildings',
  'Hospitality facilities',
  'Other suitable commercial properties',
];

export function SpacesSolutionsSection({
  onDiscussRequirements,
}: SpacesSolutionsSectionProps) {
  return (
    <section className="py-20 lg:py-28 bg-[#FDFCDC] text-[#000814]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#003566] mb-3">
              Residential &amp; Commercial
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#003566] text-balance">
              Water Softener Care for{' '}
              <span className="font-editorial italic font-medium text-[#000814]">
                Different Spaces.
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              onDiscussRequirements(
                'General Inspection',
                'Looking to discuss water softener service requirements.'
              )
            }
            className="inline-flex items-center gap-2.5 self-start lg:self-auto px-6 py-3.5 bg-[#003566] hover:bg-[#001D3D] text-[#FDFCDC] font-display font-bold text-sm rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            <span>Discuss Your Service Requirements</span>
            <ArrowRight className="w-4 h-4 text-[#FFD60A]" />
          </button>
        </div>

        {/* Premium Split Layout: Residential (Light Editorial) vs Commercial (Midnight Navy Engineering) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Residential Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl overflow-hidden bg-white border border-[#003566]/14 flex flex-col"
          >
            <div className="aspect-[16/10] bg-[#001D3D] overflow-hidden">
              <ResilientImage
                src={SITE_IMAGES.installedSystem}
                alt="Residential whole-house water softener installed inside a contemporary villa utility room"
                fallbackTitle="Residential Water Softener Systems"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#003566]">
                  Home &amp; Multi-Unit Living
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#000814] mt-1.5">
                  Residential Services
                </h3>
                <p className="text-sm sm:text-base text-[#001D3D]/80 mt-3 leading-relaxed">
                  Installation, periodic maintenance, salt management, resin media inspection, and
                  dependable repairs tailored for everyday household water systems.
                </p>

                <div className="mt-6 pt-5 border-t border-[#003566]/12">
                  <p className="text-xs font-semibold text-[#003566] mb-3">Designed for</p>
                  <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#000814]">
                    {RESIDENTIAL_SPACES.map((space) => (
                      <span key={space} className="font-medium">
                        {space}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#003566]/12">
                <button
                  type="button"
                  onClick={() =>
                    onDiscussRequirements(
                      'Routine Maintenance',
                      'Residential property enquiry (house / villa / apartment)'
                    )
                  }
                  className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#003566] hover:text-[#000814] transition-colors cursor-pointer"
                >
                  <span>Enquire for Residential Care</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Commercial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl overflow-hidden bg-[#001D3D] text-[#FDFCDC] border border-[#003566]/40 flex flex-col"
          >
            <div className="aspect-[16/10] bg-[#000814] overflow-hidden">
              <ResilientImage
                src={SITE_IMAGES.commercialPlant}
                alt="Commercial twin-vessel duplex water softening plant with stainless steel headers and brine tanks"
                fallbackTitle="Commercial Water Softening Plants"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD60A]">
                  High-Demand Utility Plants
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#FDFCDC] mt-1.5">
                  Commercial Services
                </h3>
                <p className="text-sm sm:text-base text-[#FDFCDC]/80 mt-3 leading-relaxed">
                  System inspection, scheduled maintenance planning, technical servicing, resin
                  re-bedding, and valve repair support for commercial operations.
                </p>

                <div className="mt-6 pt-5 border-t border-white/12">
                  <p className="text-xs font-semibold text-[#FFD60A] mb-3">Designed for</p>
                  <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#FDFCDC]/90">
                    {COMMERCIAL_SPACES.map((space) => (
                      <span key={space} className="font-medium">
                        {space}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/12">
                <button
                  type="button"
                  onClick={() =>
                    onDiscussRequirements(
                      'General Inspection',
                      'Commercial facility enquiry (hotel / restaurant / office / building)'
                    )
                  }
                  className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#FFD60A] hover:text-[#FFC300] transition-colors cursor-pointer"
                >
                  <span>Enquire for Commercial Servicing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
