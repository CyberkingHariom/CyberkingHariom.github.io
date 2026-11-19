'use client';

import { useEffect, useRef } from 'react';

export default function AtmosphereBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = 0;
    let height = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Particle nodes configuration
    const particleCount = Math.min(Math.floor(window.innerWidth / 16), 85);
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.6 + 0.6,
      color: Math.random() > 0.65 
        ? '0, 245, 255' // Electric cyan
        : Math.random() > 0.4 
          ? '0, 255, 65'  // Emerald green
          : '255, 153, 51' // Saffron
    }));

    let gridOffset = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Soft atmospheric background smoke/vignette gradient
      const bgGrad = ctx.createRadialGradient(
        width * 0.5, height * 0.4, 80,
        width * 0.5, height * 0.5, Math.max(width, height) * 0.8
      );
      bgGrad.addColorStop(0, '#060E18');
      bgGrad.addColorStop(0.5, '#03080F');
      bgGrad.addColorStop(1, '#010306');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Saffron & Green ambient atmospheric light spots
      const saffronAura = ctx.createRadialGradient(width * 0.15, height * 0.25, 0, width * 0.15, height * 0.25, width * 0.35);
      saffronAura.addColorStop(0, 'rgba(255, 153, 51, 0.055)');
      saffronAura.addColorStop(1, 'rgba(255, 153, 51, 0)');
      ctx.fillStyle = saffronAura;
      ctx.fillRect(0, 0, width, height);

      const greenAura = ctx.createRadialGradient(width * 0.85, height * 0.75, 0, width * 0.85, height * 0.75, width * 0.4);
      greenAura.addColorStop(0, 'rgba(0, 255, 65, 0.045)');
      greenAura.addColorStop(1, 'rgba(0, 255, 65, 0)');
      ctx.fillStyle = greenAura;
      ctx.fillRect(0, 0, width, height);

      const cyanAura = ctx.createRadialGradient(width * 0.5, height * 0.45, 0, width * 0.5, height * 0.45, width * 0.35);
      cyanAura.addColorStop(0, 'rgba(0, 245, 255, 0.04)');
      cyanAura.addColorStop(1, 'rgba(0, 245, 255, 0)');
      ctx.fillStyle = cyanAura;
      ctx.fillRect(0, 0, width, height);

      // 3. Subtle animated cyber grid
      gridOffset = (gridOffset + 0.15) % 60;
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = 'rgba(0, 245, 255, 0.035)';

      // Vertical grid lines
      for (let x = 0; x < width; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal moving grid lines
      for (let y = gridOffset; y < height; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 4. Moving particles & proximity web connections
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        else if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        else if (p.y > height) p.y = 0;

        // Draw particle dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, 0.75)`;
        ctx.shadowColor = `rgba(${p.color}, 0.8)`;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            const alpha = (1 - dist / 110) * 0.16;
            ctx.strokeStyle = `rgba(0, 245, 255, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
