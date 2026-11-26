import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Star {
  x: number;
  y: number;
  baseVx: number;
  baseVy: number;
  vx: number;
  vy: number;
  size: number;
  baseOpacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: string;
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const stars: Star[] = [];
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 45 : 95;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const handleTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, active: true };
      }
    };
    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };
    window.addEventListener('mousemove', handleMouse, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    for (let i = 0; i < count; i++) {
      const baseVx = (Math.random() - 0.5) * 0.25;
      const baseVy = (Math.random() - 0.5) * 0.25;
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        baseVx,
        baseVy,
        vx: baseVx,
        vy: baseVy,
        size: Math.random() * 2 + 0.6,
        baseOpacity: Math.random() * 0.55 + 0.25,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        twinklePhase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.35 ? '#00E5FF' : Math.random() > 0.5 ? '#8B5CF6' : '#E5E7EB',
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { x: mx, y: my, active } = mouseRef.current;
      const isLight = document.documentElement.classList.contains('light');
      const lineRgb = isLight ? '2, 132, 199' : '0, 229, 255';

      // Subtle cursor aura
      if (active) {
        const grad = ctx.createRadialGradient(mx, my, 0, mx, my, 180);
        grad.addColorStop(0, `rgba(${lineRgb}, ${isLight ? 0.12 : 0.08})`);
        grad.addColorStop(0.5, isLight ? 'rgba(124, 58, 237, 0.05)' : 'rgba(139, 92, 246, 0.03)');
        grad.addColorStop(1, `rgba(${lineRgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mx, my, 180, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const s of stars) {
        s.twinklePhase += s.twinkleSpeed;
        const twinkle = 0.65 + 0.35 * Math.sin(s.twinklePhase);

        if (active) {
          const dx = mx - s.x;
          const dy = my - s.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Attract stars smoothly toward the cursor within 240px
          if (dist < 240 && dist > 12) {
            const force = (1 - dist / 240) * 0.06;
            s.vx += (dx / dist) * force;
            s.vy += (dy / dist) * force;
          }
        }

        // Dampen back toward gentle drift
        s.vx = s.vx * 0.96 + s.baseVx * 0.04;
        s.vy = s.vy * 0.96 + s.baseVy * 0.04;

        s.x += s.vx;
        s.y += s.vy;

        if (s.x < 0) s.x = canvas.width;
        if (s.x > canvas.width) s.x = 0;
        if (s.y < 0) s.y = canvas.height;
        if (s.y > canvas.height) s.y = 0;

        // Draw star glow + core
        const starColor = isLight && s.color === '#E5E7EB' ? '#0284C7' : s.color;
        ctx.save();
        ctx.globalAlpha = s.baseOpacity * twinkle;
        ctx.fillStyle = starColor;
        ctx.shadowBlur = s.size * 4;
        ctx.shadowColor = starColor;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Draw constellation line to cursor for nearby stars
        if (active) {
          const dx = mx - s.x;
          const dy = my - s.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = `rgba(${lineRgb}, ${0.22 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // Draw subtle star-to-star constellation links
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 105) {
            ctx.beginPath();
            ctx.moveTo(stars[i].x, stars[i].y);
            ctx.lineTo(stars[j].x, stars[j].y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${0.07 * (1 - dist / 105)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('touchmove', handleTouch);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}
