import { useEffect, useState } from 'react';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export default function SpotlightBackground() {
  const reducedMotion = useReducedMotionSafe();
  const [coords, setCoords] = useState({ x: -999, y: -999, active: false });
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mq.matches);
    const onChange = (e) => setIsFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || !isFinePointer) return;

    const handleMove = (e) => setCoords({ x: e.clientX, y: e.clientY, active: true });
    const handleLeave = () => setCoords((prev) => ({ ...prev, active: false }));

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
    };
  }, [reducedMotion, isFinePointer]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="cyber-grid-bg absolute inset-0" />
      <div className="scanline-overlay absolute inset-0" />

      {!reducedMotion && isFinePointer && coords.active && (
        <div
          className="fixed inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(440px circle at ${coords.x}px ${coords.y}px, rgba(0, 255, 156, 0.06), rgba(0, 229, 255, 0.025) 45%, transparent 72%)`,
          }}
        />
      )}
    </div>
  );
}
