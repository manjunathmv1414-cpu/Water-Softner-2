import { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone, Clock, MessageSquare, X } from 'lucide-react';
import { BUSINESS_CONTACT, type ServiceOption } from '../data/siteContent';
import { ServiceEnquiryForm } from './ServiceEnquiryForm';

interface FinalCtaAndFooterProps {
  onBookService: (service?: ServiceOption) => void;
}

type LegalDoc = 'privacy' | 'terms' | null;

export function FinalCtaAndFooter({ onBookService }: FinalCtaAndFooterProps) {
  const [showCompactForm, setShowCompactForm] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalDoc>(null);

  return (
    <>
      {/* SECTION 11: Final Conversion Band */}
      <section
        id="contact"
        className="relative py-20 lg:py-28 bg-[#001D3D] text-[#FDFCDC] overflow-hidden scroll-mt-16"
      >
        {/* Subtle Architectural Water-Ripple Line Backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 140 Q 300 60 600 140 T 1200 140"
            fill="none"
            stroke="#FFD60A"
            strokeWidth="1.2"
          />
          <path
            d="M 0 210 Q 300 130 600 210 T 1200 210"
            fill="none"
            stroke="#FDFCDC"
            strokeWidth="1"
          />
          <path
            d="M 0 280 Q 300 200 600 280 T 1200 280"
            fill="none"
            stroke="#FDFCDC"
            strokeWidth="0.8"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className={showCompactForm ? 'lg:col-span-7 space-y-6' : 'lg:col-span-8 space-y-6'}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD60A]">
                Ready When You Are
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#FDFCDC] text-balance">
                Is Your Water Softener Ready to Perform at Its Best?
              </h2>
              <p className="text-base sm:text-lg text-[#FDFCDC]/82 leading-relaxed max-w-2xl">
                Get professional assistance for installation, maintenance, resin media replacement,
                and water softener repairs in Bangalore.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onBookService()}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#FFD60A] hover:bg-[#FFC300] text-[#000814] font-display font-bold text-sm rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A]"
                >
                  <span>Book a Service</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 border border-[#FDFCDC]/30 hover:border-[#FFD60A] hover:text-[#FFD60A] text-[#FDFCDC] font-display font-semibold text-sm rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#FFD60A]" />
                  <span>Call Our Team</span>
                </a>

                <button
                  type="button"
                  onClick={() => setShowCompactForm((prev) => !prev)}
                  className="text-sm font-medium text-[#FDFCDC]/80 hover:text-[#FFD60A] underline underline-offset-4 cursor-pointer px-2 py-2"
                >
                  {showCompactForm ? 'Hide quick enquiry form' : 'Open quick enquiry form here'}
                </button>
              </div>
            </div>

            {showCompactForm ? (
              <div className="lg:col-span-5">
                <ServiceEnquiryForm
                  source="footer-cta-form"
                  variant="compact"
                  idPrefix="cta"
                />
              </div>
            ) : (
              <div className="lg:col-span-4 rounded-xl bg-[#000814]/55 border border-white/12 p-6 sm:p-7 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD60A]">
                  Direct Service Desk
                </p>
                <div className="space-y-3 text-sm text-[#FDFCDC]/85">
                  <a
                    href={BUSINESS_CONTACT.phoneHref}
                    className="flex items-center gap-3 hover:text-[#FFD60A] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#FFD60A] shrink-0" />
                    <span className="tabular-nums font-medium">{BUSINESS_CONTACT.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${BUSINESS_CONTACT.email}`}
                    className="flex items-center gap-3 hover:text-[#FFD60A] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#FFD60A] shrink-0" />
                    <span className="truncate">{BUSINESS_CONTACT.email}</span>
                  </a>
                  <a
                    href={BUSINESS_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 hover:text-[#FFD60A] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#FFD60A] shrink-0" />
                    <span>WhatsApp Service Enquiry</span>
                  </a>
                </div>
                <p className="text-[11px] text-[#FDFCDC]/55 pt-3 border-t border-white/10">
                  Placeholder business contact details shown—update in configuration with verified
                  number and address.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 12: Spacious Premium Footer */}
      <footer className="bg-[#000814] text-[#FDFCDC] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          {/* Top Brand Summary Row */}
          <div className="pb-12 mb-12 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <a
                href="#top"
                className="font-display text-2xl font-extrabold tracking-tight text-[#FDFCDC]"
              >
                {BUSINESS_CONTACT.fullBrandName}
              </a>
              <p className="text-sm text-[#FDFCDC]/70 mt-2 max-w-md">
                {BUSINESS_CONTACT.tagline}
              </p>
            </div>
            <p className="text-xs text-[#FDFCDC]/60">
              Residential &amp; Commercial Water Softener Care · {BUSINESS_CONTACT.city}
            </p>
          </div>

          {/* 4-Column Organized Directory */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Column 1: Company */}
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#FFD60A] mb-4">
                Company
              </h3>
              <ul className="space-y-3 text-sm text-[#FDFCDC]/78">
                <li>
                  <a href="#about" className="hover:text-[#FFD60A] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#FFD60A] transition-colors">
                    Our Services
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#FFD60A] transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Services */}
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#FFD60A] mb-4">
                Services
              </h3>
              <ul className="space-y-3 text-sm text-[#FDFCDC]/78">
                <li>
                  <button
                    type="button"
                    onClick={() => onBookService('Water Softener Installation')}
                    className="hover:text-[#FFD60A] transition-colors text-left cursor-pointer"
                  >
                    Water Softener Installation
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onBookService('Routine Maintenance')}
                    className="hover:text-[#FFD60A] transition-colors text-left cursor-pointer"
                  >
                    Routine Maintenance
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onBookService('Resin Media Replacement')}
                    className="hover:text-[#FFD60A] transition-colors text-left cursor-pointer"
                  >
                    Resin Media Replacement
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onBookService('Valve or Tank Repairs')}
                    className="hover:text-[#FFD60A] transition-colors text-left cursor-pointer"
                  >
                    Valve &amp; Tank Repairs
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Service Information */}
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#FFD60A] mb-4">
                Service Information
              </h3>
              <ul className="space-y-3 text-sm text-[#FDFCDC]/78">
                <li>
                  <a href="#services" className="hover:text-[#FFD60A] transition-colors">
                    Standard Service Coverage
                  </a>
                </li>
                <li>
                  <a href="#coverage" className="hover:text-[#FFD60A] transition-colors">
                    Bangalore Service Areas
                  </a>
                </li>
                <li>
                  <a href="#faqs" className="hover:text-[#FFD60A] transition-colors">
                    Frequently Asked Questions
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact (Editable Placeholders) */}
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#FFD60A] mb-4">
                Contact
              </h3>
              <ul className="space-y-3 text-sm text-[#FDFCDC]/78">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#FFD60A] shrink-0 mt-0.5" />
                  <a href={BUSINESS_CONTACT.phoneHref} className="hover:text-[#FFD60A] tabular-nums">
                    {BUSINESS_CONTACT.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#FFD60A] shrink-0 mt-0.5" />
                  <a href={`mailto:${BUSINESS_CONTACT.email}`} className="hover:text-[#FFD60A] break-all">
                    {BUSINESS_CONTACT.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FFD60A] shrink-0 mt-0.5" />
                  <span>{BUSINESS_CONTACT.address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#FFD60A] shrink-0 mt-0.5" />
                  <span>{BUSINESS_CONTACT.workingHours}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FDFCDC]/55">
            <p>
              &copy; {new Date().getFullYear()} {BUSINESS_CONTACT.fullBrandName}. All rights
              reserved.
            </p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-[#FFD60A] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-[#FFD60A] transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Clean Legal Info Modal (No Dead Footer Links) */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
          className="fixed inset-0 z-50 bg-[#000814]/80 backdrop-blur-sm flex items-center justify-center p-5"
          onClick={() => setLegalModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg w-full rounded-xl bg-[#FDFCDC] text-[#000814] p-6 sm:p-8 shadow-2xl border border-[#003566]/20"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#003566]/15">
              <h3 className="font-display text-xl font-bold text-[#003566]">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setLegalModal(null)}
                className="w-9 h-9 rounded-md hover:bg-[#003566]/10 inline-flex items-center justify-center text-[#003566] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className="mt-4 space-y-3 text-sm text-[#001D3D]/85 leading-relaxed">
                <p>
                  Contact information submitted through our service enquiry forms—including your
                  name, mobile number, email address, and Bangalore locality—is used solely to
                  coordinate your requested water softener installation, maintenance, resin media
                  replacement, or repair visit.
                </p>
                <p>
                  We do not sell customer contact details to third parties. To update or request
                  removal of an enquiry record, contact our service desk directly.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm text-[#001D3D]/85 leading-relaxed">
                <p>
                  All service scope, spare part availability, resin media requirements, and site
                  installation details are confirmed after inspecting the water softener equipment
                  and plumbing layout on site.
                </p>
                <p>
                  Technician scheduling depends on location coverage across Bangalore and prior
                  confirmation from our service team.
                </p>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-[#003566]/15 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-5 py-2.5 bg-[#003566] hover:bg-[#001D3D] text-[#FDFCDC] text-xs font-display font-bold rounded-md cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
