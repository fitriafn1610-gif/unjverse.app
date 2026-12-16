import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Ticket, FileText } from 'lucide-react';

const CORE_FEATURES = [
  {
    id: 'beranda',
    title: 'Beranda',
    description:
      'Kalender event, upcoming events, dan berbagai kegiatan kampus dalam satu halaman.',
    icon: Calendar,
  },
  {
    id: 'beli-tiket',
    title: 'Beli Tiket',
    description: 'Cari dan beli tiket dari berbagai event kampus dengan mudah.',
    icon: Ticket,
  },
  {
    id: 'press-release',
    title: 'Press Release',
    description:
      'Informasi dan dokumentasi kegiatan terbaru secara lengkap setelah event berlangsung.',
    icon: FileText,
  },
];

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="relative bg-[#F5FBF8] py-11 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs sm:text-sm font-bold text-[#00845E] tracking-wide">Features</p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#183B32] [text-wrap:balance]">
            Discover What UNJVERSE Offers.
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-[#183B32]/75">
            Tiga pilar utama agar mahasiswa UNJ selalu terhubung dengan agenda kampus secara praktis.
          </p>
        </motion.div>

        {/* Three Main Feature Cards */}
        <div className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
          {CORE_FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group flex sm:block items-start gap-4 rounded-2xl sm:rounded-3xl bg-white p-4.5 sm:p-7 border border-[#DFF1E9] shadow-[0_8px_24px_-14px_rgba(0,107,79,0.12)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-15px_rgba(0,107,79,0.2)]"
              >
                <div className="inline-flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[#DFF1E9] text-[#006B4F] transition-colors duration-200 group-hover:bg-[#006B4F] group-hover:text-[#F7D84A]">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="sm:mt-5 font-display text-base sm:text-xl font-bold text-[#183B32]">
                    {feat.title}
                  </h3>
                  <p className="mt-1 sm:mt-2 text-xs sm:text-base leading-relaxed text-[#183B32]/75">
                    {feat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
