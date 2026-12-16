import React, { useState } from 'react';
import { Calendar, FileText, User, CheckCircle2, MapPin } from 'lucide-react';
import { CAMPUS_EVENTS } from '../data/unjverseData';
import { UnjverseLogo } from './BrandVisuals';

type AppTab = 'beranda' | 'press' | 'profil';

export const PhoneMockup: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('beranda');
  const [savedIds, setSavedIds] = useState<string[]>(['evt-art-music-fest']);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="relative mx-auto w-full max-w-[272px] sm:max-w-[310px]">
      {/* Soft Ambient Glow */}
      <div
        className="pointer-events-none absolute -inset-3 rounded-[2.6rem] bg-gradient-to-br from-[#DFF1E9] via-[#F7D84A]/25 to-[#00845E]/15 blur-xl"
        aria-hidden="true"
      />

      {/* Sleek Smartphone Frame */}
      <div className="relative overflow-hidden rounded-[2.3rem] sm:rounded-[2.55rem] border-[6px] border-[#183B32] bg-[#0C4733] shadow-[0_22px_54px_-15px_rgba(24,59,50,0.28)]">
        {activeTab === 'beranda' ? (
          <div className="relative bg-white">
            {/* Seamless Phone Status Bar */}
            <div className="flex items-center justify-between bg-[#0C4733] px-4 pt-2.5 pb-1.5 text-[10px] font-semibold text-white/95">
              <span className="tabular-nums">09:41</span>
              <div className="h-3.5 w-14 rounded-full bg-[#183B32]" aria-hidden="true" />
              <span>5G</span>
            </div>

            {/* Exact UNJVERSE Beranda Screenshot */}
            <img
              src="/assets/aistudio/beranda_screen_real.jpg"
              alt="Tampilan Beranda Aplikasi UNJVERSE"
              referrerPolicy="no-referrer"
              className="block h-auto w-full object-cover"
            />

            {/* Subtle Phone Home Indicator */}
            <div className="flex justify-center bg-white pt-1 pb-2" aria-hidden="true">
              <div className="h-1 w-20 rounded-full bg-[#183B32]/20" />
            </div>

            {/* Interactive Invisible Bottom Tab Hotspots Aligned to Screenshot Nav */}
            <div className="absolute inset-x-0 bottom-2 grid h-[10.5%] grid-cols-3">
              <button
                type="button"
                onClick={() => setActiveTab('beranda')}
                aria-label="Tab Beranda"
                className="cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B4F]"
              />
              <button
                type="button"
                onClick={() => setActiveTab('press')}
                aria-label="Tab Press Release"
                className="cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B4F]"
              />
              <button
                type="button"
                onClick={() => setActiveTab('profil')}
                aria-label="Tab Profil"
                className="cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B4F]"
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col bg-[#F8FCFA]">
            {/* Matching Green-Gold Header */}
            <div className="bg-gradient-to-br from-[#006B4F] via-[#007B57] to-[#7D8C1F] px-4 pt-3 pb-3.5 text-white">
              <div className="mb-2 flex items-center justify-between text-[10px] font-semibold opacity-95">
                <span className="tabular-nums">09:41</span>
                <div className="h-3.5 w-16 rounded-full bg-[#183B32]" aria-hidden="true" />
                <span>5G</span>
              </div>

              <UnjverseLogo variant="light" size="sm" className="scale-90 origin-left" />

              <div className="mt-2">
                <p className="text-[11px] text-[#DFF1E9]">Halo, Raka!</p>
                <p className="font-display text-sm font-bold text-white">
                  {activeTab === 'press' ? 'Press Release & Dokumentasi' : 'Profil Mahasiswa UNJ'}
                </p>
              </div>
            </div>

            {/* Secondary Screen Body */}
            <div className="h-[390px] sm:h-[438px] overflow-y-auto bg-[#F8FCFA] p-3 space-y-2.5">
              {activeTab === 'press' &&
                CAMPUS_EVENTS.map((ev) => (
                  <article
                    key={ev.id}
                    className="rounded-2xl border border-[#DFF1E9] bg-white p-3 shadow-xs"
                  >
                    <p className="text-[10px] font-semibold text-[#00845E]">
                      Liputan Kampus · {ev.dateLabel}
                    </p>
                    <h4 className="mt-1 font-display text-xs font-bold text-[#183B32]">
                      {ev.title}
                    </h4>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#183B32]/75">
                      {ev.pressSummary}
                    </p>
                  </article>
                ))}

              {activeTab === 'profil' && (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-[#DFF1E9] bg-white p-3.5 shadow-xs">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DFF1E9] font-display text-sm font-extrabold text-[#006B4F]">
                        RK
                      </div>
                      <div>
                        <p className="font-display text-sm font-bold text-[#183B32]">Raka Pratama</p>
                        <p className="text-[11px] text-[#00845E]">Mahasiswa UNJ · Angkatan 2024</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="px-0.5 text-xs font-bold text-[#183B32]">Event Tersimpan</p>
                    {CAMPUS_EVENTS.slice(0, 3).map((ev) => {
                      const isSaved = savedIds.includes(ev.id);
                      return (
                        <div
                          key={ev.id}
                          className="rounded-2xl border border-[#DFF1E9] bg-white p-3 shadow-xs"
                        >
                          <p className="text-[10px] font-semibold text-[#00845E]">{ev.dateLabel}</p>
                          <h4 className="mt-0.5 font-display text-xs font-bold text-[#183B32]">
                            {ev.title}
                          </h4>
                          <div className="mt-1 flex items-center gap-1 text-[10px] text-[#183B32]/70">
                            <MapPin className="h-3 w-3 text-[#00845E]" aria-hidden="true" />
                            <span className="truncate">{ev.location}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleSave(ev.id)}
                            className={`mt-2 inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[10px] font-bold transition-colors cursor-pointer ${
                              isSaved
                                ? 'bg-[#DFF1E9] text-[#006B4F]'
                                : 'bg-[#F7D84A] text-[#183B32]'
                            }`}
                          >
                            {isSaved && <CheckCircle2 className="h-3 w-3" aria-hidden="true" />}
                            <span>{isSaved ? 'Disimpan' : 'Simpan Event'}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Navigation Bar */}
            <div className="grid grid-cols-3 border-t border-[#DFF1E9] bg-white px-2 py-2">
              <button
                type="button"
                onClick={() => setActiveTab('beranda')}
                className="flex flex-col items-center gap-0.5 rounded-xl py-1 text-[10px] font-semibold text-[#183B32]/65 hover:text-[#006B4F] cursor-pointer"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Beranda</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('press')}
                className={`flex flex-col items-center gap-0.5 rounded-xl py-1 text-[10px] font-semibold cursor-pointer ${
                  activeTab === 'press'
                    ? 'bg-[#DFF1E9] text-[#006B4F]'
                    : 'text-[#183B32]/65 hover:text-[#006B4F]'
                }`}
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Press Release</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('profil')}
                className={`flex flex-col items-center gap-0.5 rounded-xl py-1 text-[10px] font-semibold cursor-pointer ${
                  activeTab === 'profil'
                    ? 'bg-[#DFF1E9] text-[#006B4F]'
                    : 'text-[#183B32]/65 hover:text-[#006B4F]'
                }`}
              >
                <User className="h-4 w-4" aria-hidden="true" />
                <span>Profil</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Clean Interactive Screen Switcher */}
      <div className="mt-4 flex items-center justify-center gap-1.5">
        {(
          [
            { id: 'beranda', label: 'Beranda' },
            { id: 'press', label: 'Press Release' },
            { id: 'profil', label: 'Profil' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#006B4F] text-white'
                : 'bg-[#DFF1E9]/60 text-[#006B4F] hover:bg-[#DFF1E9]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};
