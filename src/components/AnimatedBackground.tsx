import React from 'react';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* Animated flowing lines */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="purpleGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#A855F7" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        
        {/* Flowing line 1 */}
        <path
          d="M-100,200 Q400,100 800,300 T1600,200"
          stroke="url(#purpleGlow)"
          strokeWidth="2"
          fill="none"
          className="animate-pulse"
        >
          <animate
            attributeName="d"
            dur="15s"
            repeatCount="indefinite"
            values="M-100,200 Q400,100 800,300 T1600,200;M-100,300 Q400,200 800,100 T1600,400;M-100,200 Q400,100 800,300 T1600,200"
          />
        </path>
        
        {/* Flowing line 2 */}
        <path
          d="M-100,600 Q300,400 700,650 T1500,500"
          stroke="url(#purpleGlow)"
          strokeWidth="1.5"
          fill="none"
          className="animate-pulse"
          style={{ animationDelay: '2s' }}
        >
          <animate
            attributeName="d"
            dur="20s"
            repeatCount="indefinite"
            values="M-100,600 Q300,400 700,650 T1500,500;M-100,500 Q300,700 700,400 T1500,800;M-100,600 Q300,400 700,650 T1500,500"
          />
        </path>
        
        {/* Flowing line 3 */}
        <path
          d="M-50,900 Q350,750 750,950 T1400,800"
          stroke="url(#purpleGlow)"
          strokeWidth="1"
          fill="none"
          className="animate-pulse"
          style={{ animationDelay: '4s' }}
        >
          <animate
            attributeName="d"
            dur="18s"
            repeatCount="indefinite"
            values="M-50,900 Q350,750 750,950 T1400,800;M-50,800 Q350,1000 750,700 T1400,1000;M-50,900 Q350,750 750,950 T1400,800"
          />
        </path>
      </svg>
    </div>
  );
};

export default AnimatedBackground;