import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Instagram, ArrowUpRight, Copy, Check, Send } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('sevorateam@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Mohon lengkapi nama, email, dan pesan terlebih dahulu.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setErrorMsg('Format alamat email belum valid.');
      return;
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="relative bg-white py-11 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-4 sm:space-y-6"
          >
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#00845E] tracking-wide">Contact</p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#183B32] [text-wrap:balance]">
                Have Questions? Let&apos;s Connect!
              </h2>
              <p className="mt-2 sm:mt-3 text-sm sm:text-base lg:text-lg leading-relaxed text-[#183B32]/80">
                Reach out to our team for more information about UNJVERSE.
              </p>
            </div>

            <div className="space-y-3 pt-1">
              {/* Clickable Email Card */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DFF1E9] bg-[#F7FBF9] p-3.5 sm:p-5 transition-colors hover:border-[#00845E]/35">
                <a
                  href="mailto:sevorateam@gmail.com"
                  className="flex items-center gap-3 sm:gap-4 min-w-0 group focus-visible:outline-none"
                >
                  <span className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#DFF1E9] text-[#006B4F] transition-colors group-hover:bg-[#006B4F] group-hover:text-[#F7D84A]">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs font-medium text-[#183B32]/65">Email Resmi Tim</p>
                    <p className="font-display text-sm sm:text-lg font-bold text-[#183B32] truncate group-hover:text-[#006B4F]">
                      sevorateam@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFF1E9] bg-white px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs font-semibold text-[#006B4F] hover:bg-[#DFF1E9]/60 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                  <a
                    href="mailto:sevorateam@gmail.com"
                    className="inline-flex items-center gap-1 rounded-xl bg-[#F7D84A] px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-bold text-[#183B32] hover:bg-[#fae26d] transition-colors"
                  >
                    <span>Kirim</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Clickable Instagram Card */}
              <a
                href="https://instagram.com/unjverse"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#DFF1E9] bg-[#F7FBF9] p-3.5 sm:p-5 transition-all hover:border-[#00845E]/35 hover:bg-white hover:shadow-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B4F]"
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <span className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#DFF1E9] text-[#006B4F] transition-colors group-hover:bg-[#006B4F] group-hover:text-[#F7D84A]">
                    <Instagram className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs font-medium text-[#183B32]/65">Instagram</p>
                    <p className="font-display text-sm sm:text-lg font-bold text-[#183B32] group-hover:text-[#006B4F]">
                      @unjverse
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-xl bg-[#006B4F] px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-white group-hover:bg-[#00845E] transition-colors shrink-0">
                  <span>Kunjungi</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right: Validated Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-2xl sm:rounded-3xl border border-[#DFF1E9] bg-[#FAFDFB] p-5 sm:p-8 shadow-[0_12px_32px_-18px_rgba(0,107,79,0.12)]"
          >
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#183B32]">
              Kirim Pertanyaan atau Kolaborasi Event
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#183B32]/70">
              Untuk organisasi mahasiswa, UKM, maupun mitra acara di lingkungan UNJ.
            </p>

            {submitted ? (
              <div className="mt-5 rounded-2xl border border-[#00845E]/25 bg-[#DFF1E9]/65 p-4 sm:p-5">
                <p className="font-display text-sm sm:text-base font-bold text-[#006B4F]">
                  Pesan berhasil dikirim!
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#183B32]/80">
                  Terima kasih telah menghubungi tim UNJVERSE. Kami akan merespons melalui email
                  sevorateam@gmail.com.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-3.5 rounded-xl bg-[#006B4F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00845E] transition-colors cursor-pointer"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 sm:mt-6 space-y-3 sm:space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#183B32] mb-1.5"
                  >
                    Nama Lengkap / Organisasi
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: BEM Fakultas Teknik UNJ"
                    className="w-full rounded-xl border border-[#DFF1E9] bg-white px-4 py-2.5 text-sm text-[#183B32] placeholder:text-[#183B32]/40 focus:border-[#00845E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#183B32] mb-1.5"
                  >
                    Alamat Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@mahasiswa.unj.ac.id"
                    className="w-full rounded-xl border border-[#DFF1E9] bg-white px-4 py-2.5 text-sm text-[#183B32] placeholder:text-[#183B32]/40 focus:border-[#00845E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#183B32] mb-1.5"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan pertanyaan atau detail publikasi event kampus..."
                    className="w-full rounded-xl border border-[#DFF1E9] bg-white px-4 py-2.5 text-sm text-[#183B32] placeholder:text-[#183B32]/40 focus:border-[#00845E] focus:outline-none resize-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-semibold text-red-700">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F7D84A] px-5 py-3 text-sm font-bold text-[#183B32] shadow-xs transition-all duration-150 hover:bg-[#fae26d] cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Kirim Pesan</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
