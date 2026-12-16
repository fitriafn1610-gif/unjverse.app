import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { WaveDivider } from './BrandVisuals';
import { HeroPhone3D } from './HeroPhone3D';

export const HeroSection: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-6 sm:pt-12 lg:pt-16"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 lg:pb-8">
        <div className="grid grid-cols-12 gap-3 sm:gap-6 md:gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-7 sm:col-span-6 flex flex-col items-start"
          >
            <h1 className="font-display text-[1.25rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[3.5rem] font-extrabold leading-[1.12] tracking-tight text-[#183B32] [text-wrap:balance]">
              Find and Join Events in One{' '}
              <span className="inline-flex items-baseline align-baseline">
                <img
                  src="/assets/aistudio/unjverse_wordmark_only.png"
                  alt="UNJVERSE"
                  referrerPolicy="no-referrer"
                  className="inline-block h-[0.95em] w-auto -mb-[0.08em] object-contain"
                />
              </span>
              .
            </h1>

            <p className="mt-2.5 sm:mt-4 lg:mt-5 max-w-xl text-[11px] sm:text-sm md:text-base lg:text-lg leading-relaxed text-[#183B32]/80">
              Discover campus events, connect with communities, and never miss an exciting
              experience. All in one place.
            </p>

            {/* Primary Action Button */}
            <div className="mt-4 sm:mt-6 lg:mt-8 flex flex-wrap items-center gap-2 sm:gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('about')}
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl bg-[#F7D84A] px-3 py-2 sm:px-5 sm:py-3 lg:px-6 lg:py-3.5 text-[11px] sm:text-sm lg:text-base font-bold text-[#183B32] shadow-[0_8px_20px_-8px_rgba(247,216,74,0.8)] transition-all duration-150 hover:bg-[#fae26d] hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B4F]"
              >
                <span>Explore UNJVERSE</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: 3D Smartphone UNJVERSE Beranda Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-5 sm:col-span-6 relative flex justify-center"
          >
            <HeroPhone3D />
          </motion.div>
        </div>
      </div>

      {/* Taller Signature Green & Yellow Abstract Waves Rising at Bottom of Hero */}
      <div className="relative z-0 -mt-10 sm:-mt-20 lg:-mt-24">
        <WaveDivider variant="hero" />
      </div>
    </section>
  );
};
