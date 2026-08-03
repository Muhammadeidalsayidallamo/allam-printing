import React, { useEffect, useState } from 'react';

const CursorFollower: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });

      // Check if target is interactive
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = !!target.closest('a, button, input, select, textarea, [role="button"], .glass-card, .interactive-hover');
        setIsHovered(isInteractive);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <>
      {/* Outer ambient glow ring */}
      <div
        className="cursor-halo hidden md:block"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          width: isHovered ? '64px' : isClicking ? '28px' : '40px',
          height: isHovered ? '64px' : isClicking ? '28px' : '40px',
          background: isHovered
            ? 'radial-gradient(circle, rgba(14,165,233,0.3) 0%, rgba(236,72,153,0.15) 60%, rgba(0,0,0,0) 100%)'
            : 'radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(139,92,246,0.1) 70%, rgba(0,0,0,0) 100%)',
          border: isHovered ? '1px solid rgba(56,189,248,0.6)' : '1px solid rgba(255,255,255,0.15)',
          boxShadow: isHovered
            ? '0 0 25px rgba(14,165,233,0.5), inset 0 0 15px rgba(236,72,153,0.3)'
            : '0 0 10px rgba(56,189,248,0.2)',
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.85 : 1})`,
        }}
      />
      {/* Tiny sharp center dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 bg-sky-400 rounded-full pointer-events-none z-[999999] hidden md:block"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          transform: 'translate(-50%, -50%)',
          boxShadow: '0 0 8px #38bdf8',
        }}
      />
    </>
  );
};

export default CursorFollower;
