import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { BUSINESS_CONTACT, SITE_IMAGES, type ServiceOption } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';
import { ServiceEnquiryForm } from './ServiceEnquiryForm';

interface HeroSectionProps {
  preselectedService?: ServiceOption;
  preselectedLocation?: string;
  preselectedNote?: string;
  formContainerRef: React.RefObject<HTMLDivElement | null>;
  onFocusForm: () => void;
}

export function HeroSection({
  preselectedService,
  preselectedLocation,
  preselectedNote,
  formContainerRef,
  onFocusForm,
}: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [motionPlaying, setMotionPlaying] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setMotionPlaying(false);
    }
  }, []);

  // Subtle living hydrodynamic water-flow & light-caustic cinema overlay over the architectural poster
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !motionPlaying) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.00045;

      // Flowing translucent water-stream contour lines
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        const baseY = height * (0.2 + i * 0.14);
        ctx.strokeStyle =
          i === 2
            ? 'rgba(255, 214, 10, 0.14)'
            : 'rgba(253, 252, 220, 0.08)';
        ctx.lineWidth = i === 2 ? 1.4 : 1;

        for (let x = 0; x <= width; x += 24) {
          const wave =
            Math.sin(x * 0.0045 + t * (1.2 + i * 0.15) + i * 1.4) * 18 +
            Math.cos(x * 0.009 - t * 0.8 + i) * 8;
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Soft refracted water light caustics
      for (let j = 0; j < 3; j++) {
        const cx = width * (0.28 + j * 0.24) + Math.sin(t * 0.7 + j * 2) * 45;
        const cy = height * (0.35 + (j % 2) * 0.28) + Math.cos(t * 0.6 + j) * 28;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 240);
        grad.addColorStop(0, j === 1 ? 'rgba(255, 214, 10, 0.06)' : 'rgba(253, 252, 220, 0.05)');
        grad.addColorStop(1, 'rgba(0, 29, 61, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [motionPlaying]);

  return (
    <section
      id="top"
      className="relative min-h-[calc(100vh-1px)] pt-24 pb-16 lg:pt-28 lg:pb-20 bg-[#000814] text-[#FDFCDC] overflow-hidden flex items-center"
    >
      {/* Cinematic Background Visual + Flowing Water Motion Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <ResilientImage
          src={SITE_IMAGES.heroCinematic}
          alt="Modern residential water softener vessel with digital control valve and brushed pipework"
          loading="eager"
          fetchPriority="high"
          className={`w-full h-full object-cover object-center opacity-50 ${
            motionPlaying ? 'animate-slow-drift' : ''
          }`}
        />
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
        {/* Measured contrast scrim ensuring > 4.5:1 legibility across all frames */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#000814]/95 via-[#001D3D]/82 to-[#001D3D]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#000814] via-transparent to-[#000814]/50" />
      </div>

      {/* Main Asymmetrical Split-Screen Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Editorial Statement & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-center gap-3 text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#FFD60A]">
              <span>Water Softener Specialists</span>
              <span aria-hidden="true" className="text-[#FDFCDC]/40">
                |
              </span>
              <span className="text-[#FDFCDC]/85">Bangalore</span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.85rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#FDFCDC] text-balance max-w-2xl">
              Experience the Difference of{' '}
              <span className="font-editorial italic font-medium text-[#FFD60A]">
                Professionally Softened
              </span>{' '}
              Water.
            </h1>

            <p className="text-base sm:text-lg text-[#FDFCDC]/82 leading-relaxed max-w-xl tracking-[0.005em]">
              From expert installation to routine maintenance and technical repairs, get dependable
              water softener services designed to keep your system performing efficiently.
            </p>

            {/* Primary & Secondary Hero CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onFocusForm}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FFD60A] hover:bg-[#FFC300] text-[#000814] font-display font-bold text-sm rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A]"
              >
                <span>Book a Service</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#FDFCDC]/30 hover:border-[#FFD60A] hover:text-[#FFD60A] text-[#FDFCDC] font-display font-semibold text-sm rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                <span>Explore Our Services</span>
              </a>
            </div>

            {/* Quiet Brand Positioning & Motion Control */}
            <div className="pt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-4 max-w-xl">
              <p className="text-xs sm:text-sm text-[#FDFCDC]/75 font-medium">
                {BUSINESS_CONTACT.tagline}
              </p>
              <button
                type="button"
                onClick={() => setMotionPlaying((prev) => !prev)}
                aria-label={motionPlaying ? 'Pause background water motion' : 'Play background water motion'}
                className="inline-flex items-center gap-1.5 text-xs text-[#FDFCDC]/65 hover:text-[#FFD60A] transition-colors cursor-pointer"
              >
                {motionPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{motionPlaying ? 'Pause motion' : 'Play motion'}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Side: Integrated Contact Form */}
          <motion.div
            ref={formContainerRef}
            id="book-service"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 scroll-mt-24"
          >
            <ServiceEnquiryForm
              preselectedService={preselectedService}
              preselectedLocation={preselectedLocation}
              preselectedNote={preselectedNote}
              source="hero-form"
              variant="hero"
              idPrefix="hero"
            />
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to explore water softener care"
        className="hidden lg:inline-flex items-center gap-2 absolute bottom-6 left-8 z-10 text-xs text-[#FDFCDC]/60 hover:text-[#FFD60A] transition-colors"
      >
        <ArrowDown className="w-3.5 h-3.5" />
        <span>Scroll to explore</span>
      </a>
    </section>
  );
}
