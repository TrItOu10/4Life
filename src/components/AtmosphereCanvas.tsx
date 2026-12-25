import { useEffect, useRef } from 'react';

export type AtmosphereMode = 'stars' | 'petals' | 'fireflies' | 'leaves' | 'snow';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vr: number;
  alpha: number;
  phase: number;
  color: string;
}

const PALETTES: Record<AtmosphereMode, string[]> = {
  stars: ['#FFF7D6', '#FDE68A', '#E0F2FE', '#FFFFFF'],
  petals: ['#FBCFE8', '#FCE7F3', '#FFF1F2', '#F9A8D4'],
  fireflies: ['#FEF08A', '#FDE047', '#FFFBEB', '#FCD34D'],
  leaves: ['#D97706', '#C2410C', '#B45309', '#DC2626', '#EAB308'],
  snow: ['#FFFFFF', '#E2E8F0', '#F8FAFC', '#CBD5E1'],
};

export function AtmosphereCanvas({ mode }: { mode: AtmosphereMode }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const colors = PALETTES[mode];
    const count = mode === 'stars' ? 42 : mode === 'fireflies' ? 24 : 28;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx:
        mode === 'stars'
          ? (Math.random() - 0.5) * 0.08
          : mode === 'fireflies'
            ? (Math.random() - 0.5) * 0.35
            : (Math.random() - 0.3) * 0.55,
      vy:
        mode === 'stars'
          ? -0.05 - Math.random() * 0.08
          : mode === 'fireflies'
            ? (Math.random() - 0.5) * 0.25
            : mode === 'snow'
              ? 0.45 + Math.random() * 0.65
              : 0.6 + Math.random() * 0.9,
      size:
        mode === 'stars'
          ? 1.5 + Math.random() * 2.5
          : mode === 'snow'
            ? 2.2 + Math.random() * 3.4
            : mode === 'fireflies'
              ? 2.5 + Math.random() * 2.8
              : 5 + Math.random() * 5.5,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.035,
      alpha: 0.4 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      tick += 0.025;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx + Math.sin(tick + p.phase) * (mode === 'leaves' ? 0.55 : mode === 'petals' ? 0.4 : 0.15);
          p.y += p.vy;
          p.rot += p.vr;

          if (p.y > height + 20) {
            p.y = -18;
            p.x = Math.random() * width;
          } else if (p.y < -20) {
            p.y = height + 18;
            p.x = Math.random() * width;
          }
          if (p.x > width + 20) p.x = -18;
          if (p.x < -20) p.x = width + 18;
        }

        const twinkle =
          mode === 'stars' || mode === 'fireflies'
            ? 0.45 + 0.55 * Math.sin(tick * 2.2 + p.phase)
            : 1;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = p.color;

        if (mode === 'petals') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === 'leaves') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.quadraticCurveTo(p.size * 0.85, 0, 0, p.size);
          ctx.quadraticCurveTo(-p.size * 0.85, 0, 0, -p.size);
          ctx.fill();
        } else if (mode === 'stars') {
          // 4-point cartoon twinkle star
          const s = p.size;
          ctx.beginPath();
          ctx.moveTo(0, -s * 1.4);
          ctx.quadraticCurveTo(s * 0.15, -s * 0.15, s * 1.4, 0);
          ctx.quadraticCurveTo(s * 0.15, s * 0.15, 0, s * 1.4);
          ctx.quadraticCurveTo(-s * 0.15, s * 0.15, -s * 1.4, 0);
          ctx.quadraticCurveTo(-s * 0.15, -s * 0.15, 0, -s * 1.4);
          ctx.fill();
        } else if (mode === 'fireflies') {
          const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 3.2);
          grd.addColorStop(0, p.color);
          grd.addColorStop(1, 'rgba(254, 240, 138, 0)');
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 3.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full z-10"
    />
  );
}
