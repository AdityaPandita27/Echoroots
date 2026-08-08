import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState<boolean>(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Check if target is clickable
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.tagName === 'INPUT' ||
          target.getAttribute('role') === 'button' ||
          target.closest('button'))
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed z-50 transition-transform duration-75 ease-out"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: `translate(-2px, -2px) scale(${isHovering ? 1.25 : 1})`
      }}
    >
      {/* Tricolor Light Streak Trail */}
      <div className="absolute top-2 left-2 w-16 h-8 -rotate-45 pointer-events-none opacity-80 blur-[2px]">
        <div className="w-full h-full bg-gradient-to-r from-[#ff9933] via-[#ffffff] to-[#138808] opacity-70 rounded-full animate-pulse" />
      </div>

      {/* Golden Taj Mahal Arrow Pointer Icon */}
      <div className="relative w-7 h-7 drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]">
        <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-[#d4af37]">
          <path
            d="M3 3l7 18 3-7 7-3L3 3z"
            fill="url(#goldGradient)"
            stroke="#fefae0"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fefae0" />
              <stop offset="50%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#b38728" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};
