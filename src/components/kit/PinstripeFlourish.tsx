import React from "react";

type PinstripeFlourishProps = {
  className?: string;
};

export const PinstripeFlourish: React.FC<PinstripeFlourishProps> = ({ className = "w-48 h-6 text-[#ff2a85]" }) => {
  return (
    <svg className={className} viewBox="0 0 240 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Outer line accents */}
      <path d="M10 16 H75 M165 16 H230" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M25 16 Q50 8 70 16 M215 16 Q190 8 170 16" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" fill="none" />
      {/* Center pinstripe loop */}
      <path d="M75 16 C90 16 95 4 110 4 C118 4 120 16 120 16 C120 16 122 28 130 28 C145 28 150 16 165 16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" fill="none" />
      {/* Center diamond dot */}
      <polygon points="120,12 124,16 120,20 116,16" fill="currentColor" />
      {/* Outer flourish teardrops */}
      <circle cx="10" cy="16" r="2" fill="currentColor" />
      <circle cx="230" cy="16" r="2" fill="currentColor" />
    </svg>
  );
};

export default PinstripeFlourish;
