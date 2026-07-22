import { useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

/** 暗色模式粒子颜色 */
const DARK_COLORS = [
  'rgba(6, 182, 212, 0.5)',
  'rgba(59, 130, 246, 0.45)',
  'rgba(139, 92, 246, 0.4)',
  'rgba(168, 85, 247, 0.45)',
];

/** 暗色模式连线颜色 */
const DARK_LINE_COLOR = 'rgba(6, 182, 212, 0.12)';

/** 亮色模式粒子颜色 */
const LIGHT_COLORS = [
  'rgba(59, 130, 246, 0.3)',
  'rgba(99, 102, 241, 0.25)',
  'rgba(79, 70, 229, 0.28)',
  'rgba(37, 99, 235, 0.3)',
];

/** 亮色模式连线颜色 */
const LIGHT_LINE_COLOR = 'rgba(59, 130, 246, 0.1)';

function getParticleCount(width: number): number {
  if (width < 640) return 30;
  return 50;
}

function createParticles(count: number, width: number, height: number, colors: string[]): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: 1.5 + Math.random() * 2.5,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }
  return particles;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const widthRef = useRef(0);
  const heightRef = useRef(0);
  const lineColorRef = useRef('');
  const lineDistRef = useRef(150);
  const colorsRef = useRef<string[]>([]);
  const motionRef = useRef(false);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionRef.current = motionQuery.matches;

    colorsRef.current = theme === 'dark' ? DARK_COLORS : LIGHT_COLORS;
    lineColorRef.current = theme === 'dark' ? DARK_LINE_COLOR : LIGHT_LINE_COLOR;

    function setupCanvas() {
      const dpr = window.devicePixelRatio || 1;
      const rect = parent!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;

      const ctx = canvas!.getContext('2d');
      if (!ctx) return false;
      ctx.scale(dpr, dpr);
      ctxRef.current = ctx;

      widthRef.current = w;
      heightRef.current = h;
      lineDistRef.current = w < 640 ? 100 : 150;

      const count = getParticleCount(w);
      particlesRef.current = createParticles(count, w, h, colorsRef.current);
      return true;
    }

    if (!setupCanvas()) return; // Canvas 2D 不支持，静默退出

    function updatePositions() {
      const w = widthRef.current;
      const h = heightRef.current;
      const particles = particlesRef.current;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
      }
    }

    function drawFrame() {
      const ctx = ctxRef.current;
      if (!ctx) return;

      const w = widthRef.current;
      const h = heightRef.current;
      const particles = particlesRef.current;
      const lineColor = lineColorRef.current;
      const lineDist = lineDistRef.current;

      ctx.clearRect(0, 0, w, h);

      // 绘制连线
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < lineDist) {
            const alpha = 1 - dist / lineDist;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = lineColor.replace(
              /[\d.]+\)$/,
              `${(alpha * 0.15).toFixed(3)})`,
            );
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // 绘制粒子
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
    }

    function animate() {
      if (motionRef.current) {
        drawFrame();
        return;
      }
      updatePositions();
      drawFrame();
      rafRef.current = requestAnimationFrame(animate);
    }

    if (motionRef.current) {
      drawFrame();
    } else {
      rafRef.current = requestAnimationFrame(animate);
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        cancelAnimationFrame(rafRef.current);
        setupCanvas();
        if (motionRef.current) {
          drawFrame();
        } else {
          rafRef.current = requestAnimationFrame(animate);
        }
      }, 150);
    }

    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
      clearTimeout(resizeTimer);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
      role="presentation"
    />
  );
}
