import React from 'react';

interface UnjverseLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const UnjverseWordmarkSvg: React.FC<{
  variant?: 'light' | 'dark';
  sizeClass?: string;
  className?: string;
}> = ({ variant = 'light', sizeClass = 'text-[1.45rem]', className = '' }) => {
  const verseTextClass = variant === 'light' ? 'text-white' : 'text-[#0B5E3C]';
  const verseFill = variant === 'light' ? '#FFFFFF' : '#0B5E3C';

  return (
    <span
      className={`inline-flex items-baseline font-display italic font-extrabold tracking-tight leading-none select-none whitespace-nowrap ${sizeClass} ${className}`}
      aria-label="UNJVERSE"
    >
      <span className="text-[#E5AC00]">UNJ</span>
      {/* Sweeping V with curved shooting-star tail & 4-point star */}
      <span className="relative inline-block ml-[-0.02em]">
        <svg
          viewBox="0 0 120 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="inline-block h-[1.18em] w-auto align-baseline -mb-[0.21em] overflow-visible"
          aria-hidden="true"
        >
          {/* Left stroke of V (cap height y=16 to baseline y=62) */}
          <path d="M4 16H17.5L23.5 62H11.5L4 16Z" fill={verseFill} />
          {/* Right sweeping stroke of V curving up over ERSE */}
          <path
            d="M11.5 62H19.5C34 40 60 19 96 8C67 19 42 39 24.5 62H11.5Z"
            fill={verseFill}
          />
          {/* Golden shooting-star trail beside the sweeping V */}
          <path
            d="M21.5 62H27.5C42 42 66 21 98 8C71 15 44 33 21.5 62Z"
            fill="#E5AC00"
          />
          <path
            d="M34 41C51 25 73 13 96 7.5C75 10 53 21 34 41Z"
            fill="#F7D84A"
          />
          {/* Main 4-point golden star at tip of swoop */}
          <path
            d="M104 0L106.8 6.4L113.5 9L106.8 11.6L104 18L101.2 11.6L94.5 9L101.2 6.4L104 0Z"
            fill="#F7D84A"
          />
          {/* Subtle mini sparkle stars */}
          <path
            d="M84 1L85 3.5L87.5 4.5L85 5.5L84 8L83 5.5L80.5 4.5L83 3.5L84 1Z"
            fill="#F7D84A"
          />
          <path
            d="M91 14L91.8 16L93.8 16.8L91.8 17.6L91 19.6L90.2 17.6L88.2 16.8L90.2 16L91 14Z"
            fill="#F7D84A"
          />
        </svg>
      </span>
      <span className={`relative ${verseTextClass} -ml-[1.28em]`}>ERSE</span>
    </span>
  );
};

export const UnjverseLogo: React.FC<UnjverseLogoProps> = ({
  variant = 'light',
  showTagline = false,
  size = 'md',
  className = '',
}) => {
  const emblemHeights = {
    sm: 'h-7 sm:h-9 w-auto',
    md: 'h-9 sm:h-11 w-auto',
    lg: 'h-10 sm:h-14 w-auto',
  };

  const wordmarkHeights = {
    sm: 'h-5 sm:h-7 w-auto',
    md: 'h-7 sm:h-9 w-auto',
    lg: 'h-8 sm:h-11 w-auto',
  };

  const wordmarkSizeClasses = {
    sm: 'text-[1.05rem] sm:text-[1.25rem]',
    md: 'text-[1.25rem] sm:text-[1.5rem]',
    lg: 'text-[1.45rem] sm:text-[2.1rem]',
  };

  const taglineColor = variant === 'light' ? 'text-[#F7D84A]' : 'text-[#C69310]';

  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`}>
      <img
        src="/assets/aistudio/unjverse_emblem.png"
        alt="Logo Emblem UNJVERSE"
        referrerPolicy="no-referrer"
        className={`${emblemHeights[size]} shrink-0 object-contain`}
      />

      {variant === 'dark' ? (
        <img
          src={
            showTagline
              ? '/assets/aistudio/unjverse_wordmark.png'
              : '/assets/aistudio/unjverse_wordmark_only.png'
          }
          alt="UNJVERSE — Every Events, One Universe."
          referrerPolicy="no-referrer"
          className={`${wordmarkHeights[size]} shrink-0 object-contain`}
        />
      ) : (
        <div className="flex flex-col leading-none">
          <UnjverseWordmarkSvg variant={variant} sizeClass={wordmarkSizeClasses[size]} />
          {showTagline && (
            <span
              className={`text-[11px] font-semibold tracking-wide mt-0.5 whitespace-nowrap ${taglineColor}`}
            >
              Every Events, One Universe.
            </span>
          )}
        </div>
      )}
    </div>
  );
};

interface WaveDividerProps {
  variant?: 'hero' | 'section' | 'footer';
  className?: string;
}

export const WaveDivider: React.FC<WaveDividerProps> = ({ variant = 'hero', className = '' }) => {
  if (variant === 'footer') {
    return (
      <div className={`w-full overflow-hidden leading-none pointer-events-none ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 sm:h-20 md:h-24 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 44C240 104 480 8 760 54C1020 96 1250 18 1440 48V120H0V44Z"
            fill="#F7D84A"
          />
          <path
            d="M0 64C280 18 520 108 820 56C1080 12 1280 74 1440 36V120H0V64Z"
            fill="#00845E"
          />
          <path
            d="M0 78C320 42 580 112 900 72C1140 42 1320 88 1440 62V120H0V78Z"
            fill="#006B4F"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'section') {
    return (
      <div className={`w-full overflow-hidden leading-none pointer-events-none ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-9 sm:h-14 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 32C290 78 620 4 960 44C1180 70 1330 28 1440 40V90H0V32Z"
            fill="#F7D84A"
            fillOpacity="0.9"
          />
          <path
            d="M0 48C340 12 680 84 1040 42C1230 20 1350 54 1440 32V90H0V48Z"
            fill="#00845E"
          />
          <path
            d="M0 64C400 32 720 88 1120 52C1280 38 1380 62 1440 48V90H0V64Z"
            fill="#006B4F"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-24 sm:h-40 md:h-48 lg:h-56 block"
        preserveAspectRatio="none"
      >
        <path
          d="M0 106C250 186 520 34 860 98C1130 148 1310 26 1440 44V220H0V106Z"
          fill="#F7D84A"
        />
        <path
          d="M0 132C290 66 600 188 940 112C1180 58 1340 108 1440 72V220H0V132Z"
          fill="#00845E"
        />
        <path
          d="M0 158C350 108 670 198 1020 136C1240 96 1365 138 1440 108V220H0V158Z"
          fill="#006B4F"
        />
        <path
          d="M0 198C420 176 880 212 1440 186V220H0V198Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
};
