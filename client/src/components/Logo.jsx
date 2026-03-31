/**
 * JobFit AI Logo Component
 * Premium briefcase + upward arrow + spark concept
 */

export const LogoMark = ({ className = 'h-8 w-8', fillColor = 'currentColor' }) => {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Briefcase outline - modern minimal style */}
      <path
        d="M6 10C6 8.89543 6.89543 8 8 8H24C25.1046 8 26 8.89543 26 10V22C26 23.1046 25.1046 24 24 24H8C6.89543 24 6 23.1046 6 22V10Z"
        stroke={fillColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Briefcase handle */}
      <path
        d="M10 8V6C10 5.44772 10.4477 5 11 5H21C21.5523 5 22 5.44772 22 6V8"
        stroke={fillColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Upward arrow - dynamic trajectory */}
      <path
        d="M16 18V12M16 12L13 15M16 12L19 15"
        stroke={fillColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Spark/brain element - top right corner */}
      <circle cx="24" cy="7" r="2" fill={fillColor} />
      <path
        d="M24 5L24.5 3.5M25.5 6.5L27 6M24 9L24.5 10.5"
        stroke={fillColor}
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const LogoText = ({ className = '' }) => {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-7 w-7" />
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-bold tracking-tight">JobFit</span>
        <span className="text-xs font-medium bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">AI</span>
      </div>
    </div>
  );
};

export const LogoTextLarge = ({ className = '' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoMark className="h-10 w-10" />
      <div className="flex flex-col">
        <span className="text-lg font-bold tracking-tight">JobFit AI</span>
        <span className="text-xs text-slate-400">Career Intelligence Platform</span>
      </div>
    </div>
  );
};
