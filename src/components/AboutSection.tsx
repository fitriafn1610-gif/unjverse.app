import React from 'react';
import { motion } from 'motion/react';
import { Layers, CheckCircle2 } from 'lucide-react';
import { PhoneMockup } from './PhoneMockup';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative bg-white py-11 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-14 items-center">
          {/* Narrative Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-4 sm:space-y-6"
          >
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#00845E] tracking-wide">About</p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight text-[#183B32] [text-wrap:balance]">
                One Platform, Endless Campus Experiences.
              </h2>
            </div>

            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-[#183B32]/85">
              UNJVERSE is a campus event management platform that helps students discover,
              explore, and participate in various campus events.
            </p>

            {/* Problem & Solution Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1">
              <div className="rounded-2xl border border-[#DFF1E9] bg-[#F7FBF9] p-4 sm:p-5">
                <div className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#DFF1E9] text-[#006B4F]">
                  <Layers className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-sm sm:text-base font-bold text-[#183B32]">
                  Tantangan di Kampus
                </h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#183B32]/75">
                  Informasi kegiatan UNJ sering tersebar di berbagai media sosial dan grup pesan,
                  sehingga mahasiswa kerap melewatkan jadwal acara penting.
                </p>
              </div>

              <div className="rounded-2xl border border-[#00845E]/20 bg-[#DFF1E9]/45 p-4 sm:p-5">
                <div className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#006B4F] text-[#F7D84A]">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-sm sm:text-base font-bold text-[#183B32]">
                  Solusi Terintegrasi
                </h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#183B32]/80">
                  UNJVERSE menyatukan kalender event, pembelian tiket, hingga press release dalam
                  satu platform yang rapi dan terpercaya.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Interactive Smartphone Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-center"
          >
            <PhoneMockup />
            <p className="mt-2.5 text-[11px] sm:text-xs font-medium text-[#006B4F]/80 text-center max-w-xs sm:max-w-none">
              Pilih Beranda, Press Release, atau Profil untuk melihat tampilan aplikasi UNJVERSE.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
