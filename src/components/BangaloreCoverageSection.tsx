import { useState, type FormEvent } from 'react';
import { ArrowRight, MapPin, Search } from 'lucide-react';
import {
  BANGALORE_LOCALITIES,
  type BangaloreLocality,
  type ServiceOption,
} from '../data/siteContent';

interface BangaloreCoverageSectionProps {
  onEnquireLocation: (location: string, service?: ServiceOption) => void;
}

export function BangaloreCoverageSection({
  onEnquireLocation,
}: BangaloreCoverageSectionProps) {
  const [selectedLocality, setSelectedLocality] = useState<BangaloreLocality>(
    BANGALORE_LOCALITIES[1] // Indiranagar default highlight
  );
  const [query, setQuery] = useState('');
  const [checkResult, setCheckResult] = useState<{
    status: 'listed' | 'confirm';
    area: string;
    message: string;
  } | null>(null);

  const handleCheckAvailability = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    const match = BANGALORE_LOCALITIES.find(
      (loc) =>
        loc.name.toLowerCase().includes(normalized) ||
        normalized.includes(loc.name.toLowerCase())
    );

    if (match) {
      setSelectedLocality(match);
      setCheckResult({
        status: 'listed',
        area: match.name,
        message: `${match.name} is on our active Bangalore enquiry roster (${match.zone} Bangalore). Request a callback to confirm technician slot availability.`,
      });
    } else {
      setCheckResult({
        status: 'confirm',
        area: trimmed,
        message: `Please send us a quick enquiry for "${trimmed}" so our Bangalore dispatch team can verify current service coverage for your street or layout.`,
      });
    }
  };

  return (
    <section
      id="coverage"
      className="py-20 lg:py-28 bg-[#001D3D] text-[#FDFCDC] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Stylized Architectural Bangalore Map Illustration */}
          <div className="lg:col-span-6">
            <div className="rounded-xl bg-[#000814]/75 border border-white/12 p-4 sm:p-6">
              <svg
                viewBox="0 0 520 440"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Stylized map illustration of Bangalore showing configurable service enquiry localities"
              >
                <defs>
                  <pattern id="blrGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="rgba(253,252,220,0.045)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="520" height="440" fill="url(#blrGrid)" rx="8" />

                {/* Abstract Bengaluru Urban Silhouette */}
                <path
                  d="M 218 52 L 312 64 L 380 120 L 454 186 L 444 268 L 414 342 L 352 406 L 260 402 L 194 364 L 146 286 L 148 188 L 178 106 Z"
                  fill="#003566"
                  fillOpacity="0.34"
                  stroke="rgba(253,252,220,0.22)"
                  strokeWidth="1.5"
                />

                {/* Outer Ring Road & Arterial Corridors (Stylized Illustration) */}
                <ellipse
                  cx="284"
                  cy="232"
                  rx="118"
                  ry="104"
                  fill="none"
                  stroke="rgba(255,214,10,0.28)"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 276 58 L 264 232 L 262 396"
                  fill="none"
                  stroke="rgba(253,252,220,0.16)"
                  strokeWidth="1.2"
                />
                <path
                  d="M 150 226 L 284 232 L 446 208"
                  fill="none"
                  stroke="rgba(253,252,220,0.16)"
                  strokeWidth="1.2"
                />
                <path
                  d="M 284 232 L 398 320 M 284 232 L 344 392"
                  fill="none"
                  stroke="rgba(253,252,220,0.14)"
                  strokeWidth="1.2"
                />

                {/* Compass Indicator */}
                <g transform="translate(466, 46)" opacity="0.65">
                  <circle r="16" fill="none" stroke="rgba(253,252,220,0.3)" strokeWidth="1" />
                  <path d="M 0 -11 L 3 2 L -3 2 Z" fill="#FFD60A" />
                  <text y="-20" textAnchor="middle" fill="#FDFCDC" fontSize="9" fontWeight="700">
                    N
                  </text>
                </g>

                {/* Animated Locality Markers */}
                {BANGALORE_LOCALITIES.map((loc) => {
                  const isActive = loc.id === selectedLocality.id;
                  return (
                    <g
                      key={loc.id}
                      transform={`translate(${loc.x}, ${loc.y})`}
                      onClick={() => setSelectedLocality(loc)}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <circle
                          r="16"
                          fill="none"
                          stroke="#FFD60A"
                          strokeWidth="1.5"
                          className="animate-ripple-ring"
                        />
                      )}
                      <circle
                        r={isActive ? 7.5 : 5}
                        fill={isActive ? '#FFD60A' : '#FDFCDC'}
                        stroke="#000814"
                        strokeWidth="2"
                      />
                      <text
                        x={loc.x > 330 ? -10 : 10}
                        y="4"
                        textAnchor={loc.x > 330 ? 'end' : 'start'}
                        fill={isActive ? '#FFD60A' : 'rgba(253,252,220,0.78)'}
                        fontSize={isActive ? '11' : '9.5'}
                        fontWeight={isActive ? '700' : '500'}
                      >
                        {loc.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Selected Locality Detail Footer */}
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FFD60A] shrink-0" />
                  <div>
                    <p className="font-display text-sm font-bold text-[#FDFCDC]">
                      {selectedLocality.name} · {selectedLocality.zone} Bangalore
                    </p>
                    <p className="text-xs text-[#FDFCDC]/68">{selectedLocality.note}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onEnquireLocation(selectedLocality.name)}
                  className="text-xs font-display font-bold text-[#FFD60A] hover:text-[#FFC300] underline underline-offset-4 cursor-pointer"
                >
                  Enquire for {selectedLocality.name}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Coverage Info, Availability Checker & Configurable Localities List */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD60A] mb-3">
                Bangalore Service Coverage
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#FDFCDC] text-balance">
                Water Softener Services{' '}
                <span className="font-editorial italic font-medium text-[#FFD60A]">
                  Across Bangalore.
                </span>
              </h2>
              <p className="text-base text-[#FDFCDC]/80 mt-4 leading-relaxed">
                Looking for professional water softener installation, maintenance, or repair in
                Bangalore? Contact our team to discuss service availability in your location.
              </p>
            </div>

            {/* Service-Area Enquiry Field */}
            <form onSubmit={handleCheckAvailability} className="space-y-3">
              <label
                htmlFor="bangalore-area-check"
                className="block text-xs font-semibold text-[#FDFCDC]/85"
              >
                Enter your Bangalore locality or PIN code
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#FDFCDC]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="bangalore-area-check"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. Koramangala, Whitefield, Hebbal..."
                    className="w-full rounded-md bg-[#000814]/80 border border-white/20 pl-10 pr-4 py-3 text-sm text-[#FDFCDC] placeholder:text-[#FDFCDC]/45 focus:outline-none focus:ring-2 focus:ring-[#FFD60A]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FFD60A] hover:bg-[#FFC300] text-[#000814] font-display font-bold text-sm rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Check Service Availability</span>
                </button>
              </div>
            </form>

            {checkResult && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-lg bg-[#003566]/70 border border-[#FFD60A]/40 p-4 text-sm text-[#FDFCDC]"
              >
                <p className="leading-relaxed">{checkResult.message}</p>
                <button
                  type="button"
                  onClick={() => onEnquireLocation(checkResult.area)}
                  className="mt-3 inline-flex items-center gap-2 text-xs font-display font-bold text-[#FFD60A] hover:text-[#FFC300] cursor-pointer"
                >
                  <span>Pre-fill &ldquo;{checkResult.area}&rdquo; in Service Form</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Configurable Localities Directory */}
            <div className="pt-5 border-t border-white/12">
              <div className="flex items-center justify-between gap-4 mb-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FDFCDC]/75">
                  Reference Bangalore Localities
                </p>
                <span className="text-[11px] text-[#FDFCDC]/55">
                  Updated per technician scheduling
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2">
                {BANGALORE_LOCALITIES.map((loc) => {
                  const isActive = loc.id === selectedLocality.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setSelectedLocality(loc)}
                      className={`text-left text-sm py-1 transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[#FFD60A] font-semibold'
                          : 'text-[#FDFCDC]/75 hover:text-[#FDFCDC]'
                      }`}
                    >
                      {loc.name}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-[#FDFCDC]/60 mt-4 leading-relaxed">
                Don&apos;t see your neighbourhood listed? Submit an enquiry with your locality name
                so our team can confirm current coverage.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
