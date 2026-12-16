import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HOW_IT_WORKS_STEPS } from '../data/unjverseData';
import { WaveDivider } from './BrandVisuals';

export const HowItWorksSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <section id="how-it-works" className="relative bg-white pt-11 sm:pt-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pb-10 sm:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-start">
          {/* Left Sticky Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <p className="text-xs sm:text-sm font-bold text-[#00845E] tracking-wide">How It Works</p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight text-[#183B32] [text-wrap:balance]">
              Start Exploring UNJVERSE in 5 Simple Steps.
            </h2>
            <p className="mt-2.5 sm:mt-4 text-sm sm:text-base leading-relaxed text-[#183B32]/75">
              Mulai dari membuka aplikasi hingga hadir di acara kampus UNJ, semua dirancang ringkas.
            </p>

            {/* Active Step Preview Card (Desktop) */}
            <div className="hidden lg:block mt-8 rounded-3xl bg-[#DFF1E9]/55 border border-[#00845E]/15 p-6">
              <p className="text-xs font-bold text-[#006B4F] tabular-nums">
                Langkah {activeStep} dari 5
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#183B32]">
                {HOW_IT_WORKS_STEPS[activeStep - 1].title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#183B32]/80">
                {HOW_IT_WORKS_STEPS[activeStep - 1].description}
              </p>
            </div>
          </motion.div>

          {/* Right 5 Numbered Steps List */}
          <div className="lg:col-span-7 space-y-2.5 sm:space-y-4">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const isSelected = activeStep === item.step;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(item.step)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full text-left flex items-start gap-3.5 sm:gap-5 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B4F] ${
                    isSelected
                      ? 'bg-[#F5FBF8] border-[#00845E]/40 shadow-[0_10px_24px_-14px_rgba(0,107,79,0.18)]'
                      : 'bg-white border-[#DFF1E9] hover:border-[#00845E]/30 hover:bg-[#FAFDFB]'
                  }`}
                >
                  {/* Yellow Circle with Number */}
                  <span
                    className={`flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full font-display text-sm sm:text-lg font-extrabold tabular-nums transition-transform duration-150 ${
                      isSelected
                        ? 'bg-[#F7D84A] text-[#183B32] scale-105 shadow-sm'
                        : 'bg-[#F7D84A] text-[#183B32]'
                    }`}
                  >
                    {item.step}
                  </span>

                  <div className="pt-0.5">
                    <h3 className="font-display text-sm sm:text-lg lg:text-xl font-bold text-[#183B32]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#183B32]/75">
                      {item.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle Green & Yellow Wave Transition */}
      <WaveDivider variant="section" />
    </section>
  );
};
