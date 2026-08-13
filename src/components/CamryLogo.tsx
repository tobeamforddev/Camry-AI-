import React from 'react';

interface CamryLogoProps {
  className?: string;
  size?: number | string;
}

export const CamryLogo: React.FC<CamryLogoProps> = ({ className = 'w-6 h-6', size = '100%' }) => {
  return (
    <svg
      className={`${className} shrink-0`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Top row bar and circle */}
      <rect x="36" y="17" width="28" height="9" rx="1" fill="#C3C2C2" />
      <circle cx="73" cy="21.5" r="5" fill="#C3C2C2" />

      {/* Middle row: Left Orange Square */}
      <rect x="20" y="35" width="11" height="11" rx="1.5" fill="#FDB03C" />
      {/* Middle row: Middle Circle */}
      <circle cx="42.5" cy="40.5" r="5" fill="#C3C2C2" />

      {/* Middle-lower row: Left Blue Square and Middle Purple Square */}
      <rect x="20" y="52" width="11" height="11" rx="1.5" fill="#3E97F9" />
      <rect x="36" y="52" width="11" height="11" rx="1.5" fill="#A174E1" />

      {/* Bottom row bar and circle */}
      <rect x="36" y="71" width="28" height="9" rx="1" fill="#C3C2C2" />
      <circle cx="73" cy="75.5" r="5" fill="#C3C2C2" />
    </svg>
  );
};
