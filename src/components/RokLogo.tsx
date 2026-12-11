import React from 'react';

interface RokLogoProps {
  variant?: 'blue' | 'white';
  className?: string;
}

export const RokLogo: React.FC<RokLogoProps> = ({ variant = 'blue', className = '' }) => {
  const strokeColor = variant === 'white' ? '#FFFFFF' : '#1F55FE';
  const textColor = variant === 'white' ? 'text-white' : 'text-[#111827]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer double ring + geometric ROK monogram matching ROK Commerce emblem */}
        <circle cx="20" cy="20" r="18" stroke={strokeColor} strokeWidth="2.4" />
        <polygon
          points="20,4.5 33.4,12.25 33.4,27.75 20,35.5 6.6,27.75 6.6,12.25"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 14.5H19.5C21.5 14.5 22.8 15.7 22.8 17.5C22.8 19.1 21.7 20.2 20 20.4L23.2 25.8M12.5 14.5V25.8M12.5 20.4H19.5M27.5 14.5L23.8 20.1L27.8 25.8"
          stroke={strokeColor}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`text-[21px] font-extrabold tracking-tight uppercase whitespace-nowrap leading-none ${textColor}`}
      >
        ROK COMMERCE
      </span>
    </span>
  );
};
