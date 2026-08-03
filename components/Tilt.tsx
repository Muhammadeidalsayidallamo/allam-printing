import React, { useRef, useState } from 'react';

interface TiltProps {
  children: React.ReactNode;
  className?: string;
  max?: number;
  perspective?: number;
  scale?: number;
  speed?: number;
}

export const Tilt: React.FC<TiltProps> = ({
  children,
  className = '',
  max = 8,
  perspective = 1000,
  scale = 1.02,
  speed = 300,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');
  const [transition, setTransition] = useState('');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate cursor position relative to the center of the card (-0.5 to 0.5)
    const x = (e.clientX - rect.left) / width - 0.5;
    const y = (e.clientY - rect.top) / height - 0.5;

    // Calculate rotation angles (invert Y because moving mouse up should tilt it forward)
    const tiltX = -y * max;
    const tiltY = x * max;

    setTransform(`perspective(${perspective}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(${scale}, ${scale}, ${scale})`);
    setTransition('transform 50ms ease-out');
  };

  const handleMouseLeave = () => {
    setTransform(`perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`);
    setTransition(`transform ${speed}ms cubic-bezier(.03,.98,.52,.99)`);
  };

  const handleMouseEnter = () => {
    setTransition('transform 50ms ease-out');
  };

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition,
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </div>
  );
};

export default Tilt;
