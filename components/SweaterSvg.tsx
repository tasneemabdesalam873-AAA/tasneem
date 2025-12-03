import React from 'react';

interface SweaterSvgProps {
  className?: string;
}

export const SweaterSvg: React.FC<SweaterSvgProps> = ({ className }) => {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Cable Knit Pattern */}
        <pattern id="knitPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
           <path d="M5 0 L15 10 L5 20" fill="none" stroke="#F48FB1" strokeWidth="1" opacity="0.4"/>
           <path d="M15 0 L5 10 L15 20" fill="none" stroke="#F48FB1" strokeWidth="1" opacity="0.4"/>
        </pattern>

        {/* Realistic Wool Texture Noise */}
        <filter id="woolTexture" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise"/>
          <feComponentTransfer in="grayNoise" result="lightNoise">
             <feFuncA type="linear" slope="0.4" />
          </feComponentTransfer>
          <feComposite operator="in" in="lightNoise" in2="SourceGraphic" result="composite" />
          <feBlend mode="multiply" in="composite" in2="SourceGraphic" />
        </filter>

        {/* Deep Soft Shadow */}
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
          <feOffset dx="4" dy="8" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.2" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter="url(#softShadow)">
        {/* Main Body - Base Color Layer */}
        <path
          d="M140 60
             C 140 60, 170 80, 200 80
             C 230 80, 260 60, 260 60
             C 280 70, 310 90, 320 100
             L 360 240
             C 365 260, 340 270, 330 270
             L 300 260
             L 260 150
             L 260 320
             C 260 330, 140 330, 140 320
             L 140 150
             L 100 260
             L 70 270
             C 60 270, 35 260, 40 240
             L 80 100
             C 90 90, 120 70, 140 60
             Z"
          fill="#FBCFE8" /* Tailwind pink-200ish, very soft */
        />
        
        {/* Main Body - Pattern Layer */}
        <path
          d="M140 60
             C 140 60, 170 80, 200 80
             C 230 80, 260 60, 260 60
             C 280 70, 310 90, 320 100
             L 360 240
             C 365 260, 340 270, 330 270
             L 300 260
             L 260 150
             L 260 320
             C 260 330, 140 330, 140 320
             L 140 150
             L 100 260
             L 70 270
             C 60 270, 35 260, 40 240
             L 80 100
             C 90 90, 120 70, 140 60
             Z"
          fill="url(#knitPattern)"
          filter="url(#woolTexture)"
        />

        {/* Cable Knit Vertical Stripes Center */}
        <path d="M190 80 L190 320" stroke="#F48FB1" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.3" filter="url(#woolTexture)"/>
        <path d="M210 80 L210 320" stroke="#F48FB1" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.3" filter="url(#woolTexture)"/>
        
        {/* Neck Ribbing - High detail */}
        <path
          d="M140 60 C 140 60, 170 80, 200 80 C 230 80, 260 60, 260 60"
          stroke="#F48FB1"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
        />
        {/* Dashed lines for ribbing texture */}
        <path
          d="M140 60 C 140 60, 170 80, 200 80 C 230 80, 260 60, 260 60"
          stroke="#FCE7F3"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="3 3"
        />

        {/* Bottom Hem Ribbing */}
        <path
          d="M140 320 C 140 320, 200 325, 260 320"
          stroke="#F48FB1"
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M142 320 C 142 320, 200 325, 258 320"
          stroke="#FCE7F3"
          strokeWidth="2"
          fill="none"
          strokeDasharray="4 4"
        />

        {/* Sleeve Cuffs */}
        <path
          d="M70 270 L 100 260"
          stroke="#F48FB1"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M72 268 L 98 262"
          stroke="#FCE7F3"
          strokeWidth="2"
          strokeDasharray="3 3"
        />

        <path
          d="M330 270 L 300 260"
          stroke="#F48FB1"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M328 268 L 302 262"
          stroke="#FCE7F3"
          strokeWidth="2"
          strokeDasharray="3 3"
        />

        {/* Realistic Shading / Folds */}
        <g opacity="0.15">
           {/* Armpit deep shadows */}
           <path d="M140 150 Q 155 180 170 160 L 140 150 Z" fill="#BE185D" />
           <path d="M260 150 Q 245 180 230 160 L 260 150 Z" fill="#BE185D" />
           
           {/* Sleeve crease lines */}
           <path d="M90 200 Q 110 210 100 230" stroke="#BE185D" strokeWidth="3" fill="none" />
           <path d="M310 200 Q 290 210 300 230" stroke="#BE185D" strokeWidth="3" fill="none" />

           {/* Chest drape */}
           <path d="M160 220 Q 200 240 240 220" stroke="#BE185D" strokeWidth="20" fill="none" filter="url(#woolTexture)" opacity="0.4" />
        </g>

        {/* Highlights for volume */}
        <g opacity="0.3">
            <ellipse cx="170" cy="100" rx="25" ry="10" transform="rotate(-20 170 100)" fill="white" filter="url(#woolTexture)" />
            <ellipse cx="230" cy="100" rx="25" ry="10" transform="rotate(20 230 100)" fill="white" filter="url(#woolTexture)" />
        </g>
      </g>
    </svg>
  );
};