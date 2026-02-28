export default function Logo() {
  return (
    <div className="flex items-center gap-6 select-none">
      <div className="relative w-16 h-16 md:w-20 md:h-20">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
          {/* Outer Ring */}
          <circle cx="50" cy="50" r="45" fill="none" stroke="url(#grad1)" strokeWidth="1" className="opacity-40 animate-[spin_10s_linear_infinite]" />
          <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="2" strokeDasharray="10 30" className="opacity-60 animate-[spin_15s_linear_infinite_reverse]" />
          
          {/* Inner Hexagon */}
          <path d="M50 20 L76 35 L76 65 L50 80 L24 65 L24 35 Z" fill="none" stroke="white" strokeWidth="2" className="drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] animate-pulse" />
          
          {/* Core */}
          <circle cx="50" cy="50" r="6" fill="white" className="animate-pulse" />
          <circle cx="50" cy="50" r="12" fill="none" stroke="white" strokeWidth="1" className="opacity-50 animate-ping" />
          
          {/* Scanning Line */}
          <line x1="50" y1="50" x2="50" y2="5" stroke="url(#grad2)" strokeWidth="3" className="opacity-80 origin-center animate-[spin_3s_linear_infinite]" />
          
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="white" stopOpacity="0.1" />
              <stop offset="100%" stopColor="white" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="grad2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset="100%" stopColor="white" stopOpacity="1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] font-orbitron transform -skew-x-6">
          CALYX
        </h1>
        <div className="flex items-center gap-3 mt-1">
          <div className="h-[2px] w-12 bg-gradient-to-r from-transparent via-white to-transparent opacity-70"></div>
          <span className="text-[10px] md:text-xs tracking-[0.5em] text-blue-200 uppercase font-light">System V1.0</span>
        </div>
      </div>
    </div>
  );
}
