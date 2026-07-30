import React from 'react';

// Common style wrapper for icons
const IconWrapper = ({ children, size = 48, className = '' }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
    style={{ display: 'inline-block', verticalAlign: 'middle' }}
  >
    {children}
  </svg>
);

export const PixelForestIcon = ({ size }) => (
  <IconWrapper size={size}>
    {/* Pixel Pine Tree */}
    <rect x="11" y="16" width="2" height="5" fill="#78350f" stroke="#000" strokeWidth="1" />
    {/* Tree leaves - green tiers */}
    <polygon points="12,3 7,9 17,9" fill="#15803d" stroke="#000" strokeWidth="1" />
    <polygon points="12,6 5,13 19,13" fill="#16a34a" stroke="#000" strokeWidth="1" />
    <polygon points="12,10 3,17 21,17" fill="#22c55e" stroke="#000" strokeWidth="1" />
  </IconWrapper>
);

export const PixelOceanIcon = ({ size }) => (
  <IconWrapper size={size}>
    {/* Pixel Waves */}
    <path 
      d="M2,10 L5,7 L8,10 L11,7 L14,10 L17,7 L20,10 L22,8 M2,15 L5,12 L8,15 L11,12 L14,15 L17,12 L20,15 L22,13" 
      stroke="#1d4ed8" 
      strokeWidth="2" 
      strokeLinecap="square"
    />
    <path 
      d="M2,12 L5,9 L8,12 L11,9 L14,12 L17,9 L20,12 L22,10 M2,17 L5,14 L8,17 L11,14 L14,17 L17,14 L20,17 L22,15" 
      stroke="#3b82f6" 
      strokeWidth="1.5" 
      strokeLinecap="square"
    />
  </IconWrapper>
);

export const PixelVillageIcon = ({ size }) => (
  <IconWrapper size={size}>
    {/* Cute Pixel Cottage */}
    <rect x="4" y="12" width="16" height="9" fill="#e5e7eb" stroke="#000" strokeWidth="1.5" />
    {/* Roof */}
    <polygon points="12,2 2,12 22,12" fill="#ef4444" stroke="#000" strokeWidth="1.5" />
    {/* Door */}
    <rect x="10" y="15" width="4" height="6" fill="#7c2d12" stroke="#000" strokeWidth="1" />
    {/* Windows */}
    <rect x="6" y="14" width="3" height="3" fill="#38bdf8" stroke="#000" strokeWidth="1" />
    <rect x="15" y="14" width="3" height="3" fill="#38bdf8" stroke="#000" strokeWidth="1" />
  </IconWrapper>
);

export const PixelEnergyIcon = ({ size }) => (
  <IconWrapper size={size}>
    {/* Pixel Sun */}
    <rect x="9" y="9" width="6" height="6" fill="#facc15" stroke="#000" strokeWidth="1" />
    {/* Ray lines */}
    <rect x="11" y="4" width="2" height="3" fill="#eab308" />
    <rect x="11" y="17" width="2" height="3" fill="#eab308" />
    <rect x="4" y="11" width="3" height="2" fill="#eab308" />
    <rect x="17" y="11" width="3" height="2" fill="#eab308" />
    {/* Turbine Blades */}
    <path d="M12,12 L15,15 M12,12 L9,15 M12,12 L12,8" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
  </IconWrapper>
);

export const PixelFarmIcon = ({ size }) => (
  <IconWrapper size={size}>
    {/* Plowed soil bed */}
    <rect x="3" y="15" width="18" height="6" fill="#78350f" stroke="#000" strokeWidth="1.5" />
    {/* Sprouting Plant Stalk */}
    <path d="M12,15 L12,6 Q12,3 9,4 M12,10 Q16,8 15,12" stroke="#16a34a" strokeWidth="2" strokeLinecap="square" fill="none" />
    {/* Carrot leaf and carrot showing in dirt */}
    <polygon points="12,15 10,18 14,18" fill="#ea580c" stroke="#000" strokeWidth="1" />
    <rect x="9" y="12" width="6" height="3" fill="#22c55e" stroke="#000" strokeWidth="1" />
  </IconWrapper>
);

export const PixelGardenIcon = ({ size }) => (
  <IconWrapper size={size}>
    {/* Pink Pixel Flower */}
    <circle cx="12" cy="12" r="3" fill="#facc15" stroke="#000" strokeWidth="1" />
    {/* Petals */}
    <circle cx="12" cy="6" r="3.5" fill="#ec4899" stroke="#000" strokeWidth="1" />
    {/* Left/Right Petals */}
    <circle cx="6" cy="12" r="3.5" fill="#ec4899" stroke="#000" strokeWidth="1" />
    <circle cx="18" cy="12" r="3.5" fill="#ec4899" stroke="#000" strokeWidth="1" />
    {/* Bottom Petal */}
    <circle cx="12" cy="18" r="3.5" fill="#ec4899" stroke="#000" strokeWidth="1" />
    {/* Little flying bee dot */}
    <rect x="17" y="5" width="3" height="2" fill="#000" />
    <rect x="18" y="4" width="2" height="1" fill="#fbbf24" />
  </IconWrapper>
);

export const PixelStarIcon = ({ size = 24 }) => (
  <IconWrapper size={size}>
    <polygon 
      points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9" 
      fill="#facc15" 
      stroke="#000" 
      strokeWidth="1.5" 
    />
    {/* Inner shadow */}
    <polygon 
      points="12,5 13.5,9.5 18,9.5 14.5,12.5 15.5,17 12,14.5" 
      fill="#fef08a" 
    />
  </IconWrapper>
);

export const PixelHeartIcon = ({ size = 24 }) => (
  <IconWrapper size={size}>
    <path 
      d="M12,21 L10,19 C5,14.5 2,11.5 2,8 C2,5 4,3 7,3 C9,3 11,4.5 12,5.5 C13,4.5 15,3 17,3 C20,3 22,5 22,8 C22,11.5 19,14.5 14,19 L12,21 Z" 
      fill="#ef4444" 
      stroke="#000" 
      strokeWidth="1.5" 
    />
    <path 
      d="M7,5 C5.5,5 4.5,6 4.5,7.5 C4.5,9.5 6.5,11.5 10.5,15 L12,16.5 L13.5,15 C17.5,11.5 19.5,9.5 19.5,7.5 C19.5,6 18.5,5 17,5" 
      fill="#f87171" 
    />
  </IconWrapper>
);

export const PixelMapIcon = ({ size = 64 }) => (
  <IconWrapper size={size}>
    {/* Retro styled island outline */}
    <polygon 
      points="2,12 8,4 16,4 22,12 20,18 14,22 8,22 2,18" 
      fill="#fef08a" 
      stroke="#000" 
      strokeWidth="1.5" 
    />
    <polygon 
      points="4,11 9,6 15,6 20,11 18,17 13,20 9,20 4,17" 
      fill="#4ade80" 
      stroke="#000" 
      strokeWidth="1" 
    />
    {/* Mini trees/water */}
    <rect x="7" y="8" width="2" height="3" fill="#15803d" />
    <rect x="14" y="14" width="3" height="2" fill="#1d4ed8" />
  </IconWrapper>
);
