import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SERVICE_JOURNEY } from '../data/siteContent';

export function ServiceJourneySection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section
      ref={containerRef}
      className="py-20 lg:py-28 bg-[#FDFCDC] text-[#000814] border-b border-[#003566]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-14 lg:mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#003566] mb-3">
            The Service Journey
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#003566] text-balance">
            Simple Booking. Professional Service.{' '}
            <span className="font-editorial italic font-medium text-[#000814]">
              Clear Communication.
            </span>
          </h2>
        </div>

        {/* Connecting Animated Progress Track (Desktop) */}
        <div className="hidden lg:block relative mb-12" aria-hidden="true">
          <div className="h-[2px] w-full bg-[#003566]/15 rounded-full" />
          <motion.div
            style={{ scaleX: lineScaleX, transformOrigin: '0% 50%' }}
            className="absolute inset-y-0 left-0 w-full h-[2px] bg-[#003566] rounded-full"
          />
          <div className="grid grid-cols-4 absolute inset-x-0 -top-[5px]">
            {SERVICE_JOURNEY.map((stage) => (
              <div key={stage.step} className="flex items-center">
                <span className="w-3 h-3 rounded-full bg-[#FFD60A] border-2 border-[#003566]" />
              </div>
            ))}
          </div>
        </div>

        {/* 4 Stages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {SERVICE_JOURNEY.map((stage, idx) => (
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative flex flex-col justify-between pt-6 lg:pt-2 border-t border-[#003566]/15 lg:border-t-0"
            >
              <div>
                <div className="flex items-baseline justify-between mb-4">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold tabular-nums text-[#003566]/25">
                    {stage.step}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#003566]">
                    Step {stage.step}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#000814] tracking-tight">
                  {stage.title}
                </h3>

                <p className="text-sm text-[#001D3D]/80 mt-3 leading-relaxed">
                  {stage.description}
                </p>
              </div>

              <p className="mt-6 pt-4 border-t border-[#003566]/12 text-xs font-medium text-[#003566]">
                {stage.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
