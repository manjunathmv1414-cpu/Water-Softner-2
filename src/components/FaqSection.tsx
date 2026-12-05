import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      className="py-20 lg:py-28 bg-[#FDFCDC] text-[#000814] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#003566]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-[1.1] tracking-[-0.02em] text-[#003566] text-balance">
              Practical Answers on{' '}
              <span className="font-editorial italic font-medium text-[#000814]">
                Water Softener Care.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#001D3D]/78 leading-relaxed">
              Clear, straightforward guidance on servicing schedules, salt bridging, resin media,
              control valve repairs, and booking across Bangalore.
            </p>
          </div>

          {/* Right: Modern Accessible Accordion */}
          <div className="lg:col-span-8 divide-y divide-[#003566]/15 border-t border-b border-[#003566]/15">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(item.id)}
                      className="w-full py-5 sm:py-6 flex items-start justify-between gap-5 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003566]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-xs font-bold tabular-nums text-[#003566]/55 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-base sm:text-lg font-bold text-[#000814] group-hover:text-[#003566] transition-colors">
                          {item.question}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-md shrink-0 inline-flex items-center justify-center transition-colors ${
                          isOpen
                            ? 'bg-[#003566] text-[#FFD60A]'
                            : 'bg-[#003566]/8 text-[#003566] group-hover:bg-[#003566]/15'
                        }`}
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-8 sm:pl-10 pr-10 text-sm sm:text-base text-[#001D3D]/80 leading-relaxed max-w-2xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
