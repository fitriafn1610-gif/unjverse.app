import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, FileCheck2, CheckCircle2 } from 'lucide-react';

const TRUST_PILLARS = [
  {
    id: 'trusted-info',
    title: 'Informasi Event Terpercaya.',
    description:
      'Setiap publikasi acara diverifikasi langsung bersama penyelenggara resmi di lingkungan Universitas Negeri Jakarta.',
    icon: ShieldCheck,
  },
  {
    id: 'organized-pub',
    title: 'Publikasi Event Terorganisir.',
    description:
      'Jadwal, kategori, dan dokumentasi pasca acara tertata rapi sehingga mudah dicari kapan saja.',
    icon: FileCheck2,
  },
  {
    id: 'complete-detail',
    title: 'Detail Event Lengkap.',
    description:
      'Waktu pelaksanaan, lokasi gedung kampus, kuota peserta, hingga informasi tiket tersaji jelas dalam satu halaman.',
    icon: CheckCircle2,
  },
];

export const TrustSection: React.FC = () => {
  return (
    <section className="relative bg-[#006B4F] py-11 sm:py-20 text-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs sm:text-sm font-bold text-[#F7D84A] tracking-wide">Secure &amp; Trusted</p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight text-white [text-wrap:balance]">
            Trusted Information, Better Event Experiences.
          </h2>
          <p className="mt-2.5 sm:mt-4 text-sm sm:text-base lg:text-lg leading-relaxed text-[#DFF1E9]">
            UNJVERSE berkomitmen untuk menyediakan informasi event yang terpercaya dan menghadirkan
            publikasi yang jelas.
          </p>
        </motion.div>

        <div className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
          {TRUST_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex sm:block items-start gap-4 rounded-2xl sm:rounded-3xl bg-white p-4.5 sm:p-7 text-[#183B32] shadow-[0_14px_32px_-16px_rgba(0,0,0,0.22)]"
              >
                <div className="inline-flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[#DFF1E9] text-[#00845E]">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="sm:mt-5 font-display text-base sm:text-xl font-bold text-[#183B32]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 sm:mt-2 text-xs sm:text-base leading-relaxed text-[#183B32]/75">
                    {pillar.description}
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
