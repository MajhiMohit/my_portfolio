import { useEffect, useRef } from 'react';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export default function HeroMatrixRain({ containerRef }) {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window === 'undefined') return;
    if (window.innerWidth < 640) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = 0;
    let isVisible = true;
    let isTabVisible = document.visibilityState !== 'hidden';
    const fontSize = 14;
    const chars = '01';
    let columns = 0;
    let drops = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      columns = Math.max(1, Math.floor(canvas.width / fontSize));
      drops = Array.from({ length: columns }, () => Math.random() * -30);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (time) => {
      if (!isVisible || !isTabVisible) {
        animId = 0;
        return;
      }
      animId = window.requestAnimationFrame(draw);
      if (time - lastTime < 68) return;
      lastTime = time;

      ctx.fillStyle = 'rgba(5, 7, 10, 0.14)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff9c';
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i += 1) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += 0.6;
      }
    };

    const startLoop = () => {
      if (!animId && isVisible && isTabVisible) {
        animId = window.requestAnimationFrame(draw);
      }
    };

    const stopLoop = () => {
      if (animId) {
        window.cancelAnimationFrame(animId);
        animId = 0;
      }
    };

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState !== 'hidden';
      if (isTabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    let observer;
    if (containerRef?.current && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible) startLoop();
          else stopLoop();
        },
        { threshold: 0.05 }
      );
      observer.observe(containerRef.current);
    }

    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (observer) observer.disconnect();
    };
  }, [reducedMotion, containerRef]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-[0.09] sm:block"
      style={{
        maskImage:
          'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.12) 44%, rgba(0,0,0,0.95) 72%, rgba(0,0,0,1) 100%)',
        WebkitMaskImage:
          'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.12) 44%, rgba(0,0,0,0.95) 72%, rgba(0,0,0,1) 100%)',
      }}
    />
  );
}
