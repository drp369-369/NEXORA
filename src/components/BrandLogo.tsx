import React from 'react';

interface BrandLogoProps {
  className?: string;
  showSubtext?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  showSubtext = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8157FF] to-[#35D6E8] p-[1px] shadow-lg shadow-[#8157FF]/25">
        <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#080B18]">
          <svg
            viewBox="0 0 28 28"
            fill="none"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path
              d="M6 20V8L14 16L22 8V20"
              stroke="url(#nexoraLogoGrad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="6" cy="8" r="2" fill="#8157FF" />
            <circle cx="22" cy="8" r="2" fill="#35D6E8" />
            <circle cx="14" cy="16" r="2" fill="#FFFFFF" />
            <defs>
              <linearGradient
                id="nexoraLogoGrad"
                x1="6"
                y1="8"
                x2="22"
                y2="20"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#8157FF" />
                <stop offset="1" stopColor="#35D6E8" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-['Plus_Jakarta_Sans'] text-lg font-bold tracking-tight text-white">
          NEXORA <span className="text-gradient-accent">AI</span>
        </span>
        {showSubtext && (
          <span className="mt-0.5 text-[10px] font-medium tracking-widest text-[#A3AAC0] uppercase">
            Academic Prototype
          </span>
        )}
      </div>
    </div>
  );
};
