import React from 'react';
import { UnjverseLogo, WaveDivider } from './BrandVisuals';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'features', label: 'Features' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'contact', label: 'Contact' },
];

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-white">
      {/* Layered Green & Yellow Wave Transition */}
      <WaveDivider variant="footer" />

      <div className="bg-[#006B4F] text-white pt-4 pb-8 sm:pt-6 sm:pb-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-8 border-b border-white/15 pb-6 sm:pb-8">
            <div className="space-y-2">
              <UnjverseLogo variant="light" showTagline size="md" />
              <p className="text-xs sm:text-base font-medium text-[#DFF1E9]">
                Find and Join Events in One UNJVERSE.
              </p>
            </div>

            <nav
              className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-white/85"
              aria-label="Footer Navigation"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.id);
                  }}
                  className="hover:text-[#F7D84A] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 text-[11px] sm:text-sm text-[#DFF1E9]/85">
            <p>© 2026 UNJVERSE. All rights reserved.</p>
            <p>Universitas Negeri Jakarta · Every Events, One Universe.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
