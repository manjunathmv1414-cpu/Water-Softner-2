import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SITE_IMAGES, TRUST_QUALITIES } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface TestimonialSlot {
  id: string;
  category: string;
  headline: string;
  placeholderNote: string;
  meta: string;
}

/**
 * Verified-Testimonial-Ready Slots
 * Intentionally contains no fabricated reviews, fake ratings, or invented customer names.
 * Replace each entry with verified customer feedback once collected.
 */
const TESTIMONIAL_READY_SLOTS: TestimonialSlot[] = [
  {
    id: 'slot-residential',
    category: 'Residential Installation & Care',
    headline: 'Verified Bangalore Homeowner Experience — Ready for Publication',
    placeholderNote:
      'Reserved for an authentic, verified review from a Bangalore independent home or villa customer detailing system installation, water hardness testing, and ongoing maintenance.',
    meta: 'Verified Customer Name · Residential Locality, Bangalore',
  },
  {
    id: 'slot-maintenance',
    category: 'Routine Maintenance & Resin Service',
    headline: 'Verified Periodic Servicing Feedback — Ready for Publication',
    placeholderNote:
      'Reserved for a verified customer account covering brine tank cleaning, regeneration setting checks, or resin media replacement carried out by our technicians.',
    meta: 'Verified Customer Name · Apartment / Villa Community, Bangalore',
  },
  {
    id: 'slot-commercial',
    category: 'Commercial Plant Support',
    headline: 'Verified Commercial Facility Experience — Ready for Publication',
    placeholderNote:
      'Reserved for verified feedback from a hotel, restaurant, or commercial facility manager in Bangalore regarding inspection scheduling and valve repair communication.',
    meta: 'Verified Facility Contact · Commercial Property, Bangalore',
  },
];

export function TrustAndTestimonialsSection() {
  const [activeSlotIndex, setActiveSlotIndex] = useState(0);
  const [showReviewComposer, setShowReviewComposer] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerArea, setReviewerArea] = useState('');
  const [reviewText, setReviewText] = useState('');

  const featuredSlot = TESTIMONIAL_READY_SLOTS[activeSlotIndex];

  const handleCycle = (direction: -1 | 1) => {
    setActiveSlotIndex(
      (prev) => (prev + direction + TESTIMONIAL_READY_SLOTS.length) % TESTIMONIAL_READY_SLOTS.length
    );
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewText.trim()) return;
    setReviewSubmitted(true);
    setReviewerName('');
    setReviewerArea('');
    setReviewText('');
  };

  return (
    <>
      {/* SECTION 7: Why Customers Choose Professional Water Softener Servicing */}
      <section className="py-20 lg:py-28 bg-[#003566] text-[#FDFCDC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Editorial Column + Prominent Service Photograph */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD60A] mb-3">
                  Service Discipline
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#FDFCDC] text-balance">
                  Dependable Service Starts with{' '}
                  <span className="font-editorial italic font-medium text-[#FFD60A]">
                    Attention to Detail.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#FDFCDC]/80 mt-4 leading-relaxed">
                  No shortcuts and no overstated promises—just focused water softener engineering,
                  methodical diagnostics, and clear communication on every visit.
                </p>
              </div>

              <div className="rounded-xl overflow-hidden bg-[#001D3D] border border-white/12 aspect-[4/3]">
                <ResilientImage
                  src={SITE_IMAGES.technicianService}
                  alt="Water softener service specialist checking digital control settings and inspecting water quality"
                  fallbackTitle="Specialist Water Softener Care"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right: 8 Authentic Service Qualities Ledger */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 border-t border-white/15">
                {TRUST_QUALITIES.map((item, idx) => (
                  <div
                    key={item.title}
                    className="py-5 border-b border-white/15 flex flex-col justify-between"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-xs font-bold tabular-nums text-[#FFD60A]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-base font-bold text-[#FDFCDC]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#FDFCDC]/76 mt-2 pl-7 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: Customer Testimonials & Service Experiences (Verified-Ready Editorial Layout) */}
      <section className="py-20 lg:py-28 bg-[#FDFCDC] text-[#000814] border-b border-[#003566]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#003566] mb-3">
                Client Experiences
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#003566] text-balance">
                Good Service Builds{' '}
                <span className="font-editorial italic font-medium text-[#000814]">
                  Lasting Confidence.
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous experience slot"
                onClick={() => handleCycle(-1)}
                className="w-11 h-11 rounded-md border border-[#003566]/20 hover:border-[#003566] text-[#003566] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next experience slot"
                onClick={() => handleCycle(1)}
                className="w-11 h-11 rounded-md border border-[#003566]/20 hover:border-[#003566] text-[#003566] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Highlighted Editorial Slot + Secondary Slots */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Featured Editorial Statement */}
            <div className="lg:col-span-7 rounded-xl bg-white border border-[#003566]/12 p-7 sm:p-10">
              <span
                aria-hidden="true"
                className="font-editorial text-7xl leading-none text-[#FFC300] select-none block -mb-5"
              >
                &ldquo;
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={featuredSlot.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#003566]">
                    {featuredSlot.category}
                  </p>
                  <h3 className="font-editorial italic text-xl sm:text-2xl text-[#000814] mt-3 leading-snug">
                    {featuredSlot.headline}
                  </h3>
                  <p className="text-sm sm:text-base text-[#001D3D]/78 mt-4 leading-relaxed">
                    {featuredSlot.placeholderNote}
                  </p>
                  <div className="mt-6 pt-5 border-t border-[#003566]/12 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#003566]">{featuredSlot.meta}</span>
                    <span className="text-xs text-[#001D3D]/60 tabular-nums">
                      0{activeSlotIndex + 1} / 0{TESTIMONIAL_READY_SLOTS.length}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Secondary Layout + Verified Feedback Invitation */}
            <div className="lg:col-span-5 space-y-6">
              <div className="divide-y divide-[#003566]/15 border-t border-b border-[#003566]/15">
                {TESTIMONIAL_READY_SLOTS.map((slot, idx) => {
                  const isCurrent = idx === activeSlotIndex;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setActiveSlotIndex(idx)}
                      className={`w-full text-left py-4 transition-colors cursor-pointer ${
                        isCurrent ? 'text-[#003566]' : 'text-[#001D3D]/65 hover:text-[#000814]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-display text-sm font-bold">{slot.category}</span>
                        <span className="text-xs tabular-nums">0{idx + 1}</span>
                      </div>
                      <p className="text-xs mt-1 text-[#001D3D]/70 line-clamp-1">{slot.meta}</p>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <p className="text-xs text-[#001D3D]/75 leading-relaxed">
                  We publish only verified customer experiences. Already had your water softener
                  installed or serviced by our team?
                </p>

                {!showReviewComposer && !reviewSubmitted && (
                  <button
                    type="button"
                    onClick={() => setShowReviewComposer(true)}
                    className="mt-3 text-sm font-display font-bold text-[#003566] hover:text-[#000814] underline underline-offset-4 cursor-pointer"
                  >
                    Share a verified service experience
                  </button>
                )}

                {reviewSubmitted && (
                  <div className="mt-4 rounded-lg bg-[#001D3D] text-[#FDFCDC] p-4 text-xs flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FFD60A] shrink-0 mt-0.5" />
                    <span>
                      Thank you for sharing your feedback. It will be verified against your service
                      visit before being published.
                    </span>
                  </div>
                )}

                {showReviewComposer && !reviewSubmitted && (
                  <form
                    onSubmit={handleReviewSubmit}
                    className="mt-4 rounded-lg bg-white border border-[#003566]/15 p-4 space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={reviewerName}
                        onChange={(e) => setReviewerName(e.target.value)}
                        className="rounded-md border border-[#003566]/20 px-3 py-2 text-xs text-[#000814] focus:outline-none focus:ring-2 focus:ring-[#FFC300]"
                      />
                      <input
                        type="text"
                        placeholder="Locality in Bangalore"
                        value={reviewerArea}
                        onChange={(e) => setReviewerArea(e.target.value)}
                        className="rounded-md border border-[#003566]/20 px-3 py-2 text-xs text-[#000814] focus:outline-none focus:ring-2 focus:ring-[#FFC300]"
                      />
                    </div>
                    <textarea
                      required
                      rows={2}
                      placeholder="Briefly describe the installation, maintenance, or repair visit..."
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      className="w-full rounded-md border border-[#003566]/20 px-3 py-2 text-xs text-[#000814] focus:outline-none focus:ring-2 focus:ring-[#FFC300] resize-none"
                    />
                    <div className="flex items-center gap-3">
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#003566] hover:bg-[#001D3D] text-[#FDFCDC] text-xs font-display font-bold rounded-md cursor-pointer"
                      >
                        Submit for Verification
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowReviewComposer(false)}
                        className="text-xs text-[#001D3D]/65 hover:text-[#000814] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
