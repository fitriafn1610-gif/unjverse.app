import React from 'react';

export const HeroPhone3D: React.FC = () => {
  return (
    <div className="relative mx-auto flex w-full max-w-[140px] sm:max-w-[240px] md:max-w-[290px] lg:max-w-[340px] items-center justify-center py-2 sm:py-4 lg:py-5 [perspective:1200px]">
      {/* Soft Ambient Green & Yellow Glow */}
      <div
        className="pointer-events-none absolute inset-3 sm:inset-6 rounded-full bg-gradient-to-tr from-[#00845E]/20 via-[#DFF1E9]/60 to-[#F7D84A]/30 blur-xl sm:blur-2xl"
        aria-hidden="true"
      />

      {/* Grounded 3D Shadow */}
      <div
        className="pointer-events-none absolute -bottom-1 sm:-bottom-2 left-1/2 h-4 sm:h-7 lg:h-8 w-28 sm:w-44 lg:w-52 -translate-x-1/2 rounded-full bg-[#183B32]/22 blur-lg sm:blur-xl"
        aria-hidden="true"
      />

      {/* 3D Tilted Smartphone Container */}
      <div className="relative w-[124px] sm:w-[200px] md:w-[235px] lg:w-[276px] transition-transform duration-300 ease-out [transform-style:preserve-3d] [transform:rotateY(-15deg)_rotateX(6deg)_rotateZ(1.5deg)] hover:[transform:rotateY(-5deg)_rotateX(2deg)_rotateZ(0deg)]">
        {/* 3D Metallic Side Chassis Thickness */}
        <div
          className="pointer-events-none absolute inset-0 -left-1.5 sm:-left-2.5 translate-y-1 sm:translate-y-1.5 rounded-[1.4rem] sm:rounded-[2.2rem] lg:rounded-[2.6rem] bg-gradient-to-b from-[#3A5A50] via-[#183B32] to-[#0D241E] shadow-lg"
          aria-hidden="true"
        />

        {/* Side Hardware Buttons */}
        <div
          className="pointer-events-none absolute -left-2 sm:-left-3 top-12 sm:top-24 h-4 sm:h-8 w-0.5 sm:w-1 rounded-l-full bg-[#2F6355]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-2 sm:-left-3 top-20 sm:top-36 h-6 sm:h-12 w-0.5 sm:w-1 rounded-l-full bg-[#2F6355]"
          aria-hidden="true"
        />

        {/* Main 3D Phone Bezel + Exact UNJVERSE Beranda Screen */}
        <div className="relative overflow-hidden rounded-[1.3rem] sm:rounded-[2.1rem] lg:rounded-[2.45rem] border-[3px] sm:border-[5px] lg:border-[6px] border-[#183B32] bg-[#0C4733] shadow-[12px_20px_36px_-12px_rgba(24,59,50,0.38)] sm:shadow-[18px_28px_50px_-15px_rgba(24,59,50,0.4)] ring-1 ring-white/40">
          {/* Seamless Phone Status Bar */}
          <div className="flex items-center justify-between bg-[#0C4733] px-2.5 sm:px-4 pt-1.5 sm:pt-2.5 pb-1 sm:pb-1.5 text-[6px] sm:text-[9px] lg:text-[10px] font-semibold text-white/95">
            <span className="tabular-nums">09:41</span>
            <div className="h-2 sm:h-3 lg:h-3.5 w-7 sm:w-12 lg:w-14 rounded-full bg-[#183B32]" aria-hidden="true" />
            <span>5G</span>
          </div>

          <img
            src="/assets/aistudio/beranda_screen_real.jpg"
            alt="Tampilan Beranda Aplikasi UNJVERSE pada Smartphone 3D"
            referrerPolicy="no-referrer"
            className="block h-auto w-full object-cover"
          />

          {/* Subtle Phone Home Indicator */}
          <div className="flex justify-center bg-white pt-0.5 sm:pt-1 pb-1 sm:pb-2" aria-hidden="true">
            <div className="h-0.5 sm:h-1 w-10 sm:w-16 lg:w-20 rounded-full bg-[#183B32]/20" />
          </div>

          {/* Subtle Glass Specular Reflection */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/15"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
};
