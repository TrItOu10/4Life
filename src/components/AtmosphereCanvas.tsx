import { useEffect, useRef } from 'react';

export type AtmosphereMode = 'stars' | 'petals' | 'fireflies' | 'leaves' | 'snow';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number; // 0.35 (distant) .. 1.0 (near blurred bokeh)
  size: number;
  rot: number;
  vr: number;
  swayAmp: number;
  swayFreq: number;
  alpha: number;
  phase: number;
  color: string;
}

const PALETTES: Record<AtmosphereMode, string[]> = {
  stars: ['255,244,218', '248,224,180', '224,232,248'],
  petals: ['248,226,228', '252,242,240', '238,206,214', '255,250,248'],
  fireflies: ['255,228,166', '250,210,126', '255,242,208'],
  leaves: ['178,78,34', '148,54,28', '202,118,40', '126,64,34', '186,136,52'],
  snow: ['255,255,255', '234,240,248', '244,248,252'],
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
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const colors = PALETTES[mode];
    const count =
      mode === 'snow' ? 68 : mode === 'stars' ? 40 : mode === 'fireflies' ? 32 : 34;

    const particles: Particle[] = Array.from({ length: count }, () => {
      const depth = 0.3 + Math.random() * 0.7;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx:
          mode === 'stars' || mode === 'fireflies'
            ? (Math.random() - 0.5) * 0.14 * depth
            : (Math.random() - 0.25) * 0.5 * depth,
        vy:
          mode === 'stars' || mode === 'fireflies'
            ? (-0.06 - Math.random() * 0.12) * depth
            : mode === 'snow'
              ? (0.35 + Math.random() * 0.85) * depth
              : (0.45 + Math.random() * 0.9) * depth,
        depth,
        size:
          mode === 'stars'
            ? 1.5 + depth * 3.8
            : mode === 'fireflies'
              ? 2.2 + depth * 5.2
              : mode === 'snow'
                ? 1.1 + depth * 3.2
                : mode === 'leaves'
                  ? 4.2 + depth * 7.8
                  : 3.2 + depth * 5.6,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.025,
        swayAmp: 0.25 + Math.random() * 0.65,
        swayFreq: 0.6 + Math.random() * 0.9,
        alpha: 0.16 + depth * 0.42,
        phase: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    });

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let time = 0;

    const draw = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReduced) {
          p.x +=
            p.vx +
            Math.sin(time * p.swayFreq + p.phase) *
              p.swayAmp *
              (mode === 'leaves' ? 0.8 : mode === 'petals' ? 0.5 : 0.25) *
              p.depth;
          p.y += p.vy;
          p.rot += p.vr;

          if (p.y > height + 30) {
            p.y = -24;
            p.x = Math.random() * width;
          } else if (p.y < -30) {
            p.y = height + 24;
            p.x = Math.random() * width;
          }
          if (p.x > width + 30) p.x = -24;
          if (p.x < -30) p.x = width + 24;
        }

        const shimmer =
          mode === 'stars' || mode === 'fireflies'
            ? 0.45 + 0.55 * Math.sin(time * 1.4 + p.phase)
            : 1;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (mode === 'stars' || mode === 'fireflies') {
          // Volumetric soft out-of-focus light dust / bokeh orb
          const r = p.size * 3.1;
          const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
          grd.addColorStop(0, `rgba(${p.color}, ${Math.min(0.85, p.alpha * shimmer * 1.35)})`);
          grd.addColorStop(0.35, `rgba(${p.color}, ${p.alpha * shimmer * 0.45})`);
          grd.addColorStop(1, `rgba(${p.color}, 0)`);
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === 'snow') {
          // Realistic depth-of-field snowfall
          const r = p.size * (p.depth > 0.78 ? 1.8 : 1.0);
          const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
          grd.addColorStop(0, `rgba(${p.color}, ${p.alpha})`);
          grd.addColorStop(0.65, `rgba(${p.color}, ${p.alpha * 0.45})`);
          grd.addColorStop(1, `rgba(${p.color}, 0)`);
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === 'petals') {
          // Translucent drifting cherry blossom petal with soft edge fade
          const squash = 0.52 + 0.35 * Math.sin(time * 1.8 + p.phase);
          ctx.globalAlpha = p.alpha * 0.82;
          const grd = ctx.createLinearGradient(-p.size, -p.size, p.size, p.size);
          grd.addColorStop(0, `rgba(${p.color}, 0.92)`);
          grd.addColorStop(1, `rgba(${p.color}, 0.35)`);
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * squash, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Realistic tumbling autumn leaf silhouette with slight perspective fold
          const fold = 0.45 + 0.55 * Math.abs(Math.sin(time * 1.3 + p.phase));
          ctx.globalAlpha = p.alpha * 0.88;
          ctx.fillStyle = `rgb(${p.color})`;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * fold, -p.size * 0.35, p.size * fold * 0.9, p.size * 0.45, 0, p.size);
          ctx.bezierCurveTo(-p.size * fold * 0.9, p.size * 0.45, -p.size * fold, -p.size * 0.35, 0, -p.size);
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
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
