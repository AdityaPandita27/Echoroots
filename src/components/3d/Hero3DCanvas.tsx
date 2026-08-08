import React, { useEffect, useRef } from 'react';

export const Hero3DCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particles
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: -Math.random() * 0.4 - 0.1,
      opacity: Math.random() * 0.6 + 0.2
    }));

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let tick = 0;

    const render = () => {
      tick += 0.01;
      ctx.clearRect(0, 0, width, height);

      const offsetX = (mouseX - width / 2) * 0.02;
      const offsetY = (mouseY - height / 2) * 0.02;

      // Layer 1: Distant Indian Taj Mahal Dome Silhouette
      ctx.save();
      ctx.fillStyle = 'rgba(12, 30, 21, 0.4)';
      ctx.beginPath();
      const cx = width / 2 + offsetX;
      const cy = height * 0.65 + offsetY;

      // Dome outline
      ctx.arc(cx, cy, 140, Math.PI, 0, false);
      ctx.rect(cx - 140, cy, 280, 200);
      ctx.fill();
      ctx.restore();

      // Layer 2: Glowing Roots
      ctx.save();
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#10b981';

      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        const startX = (width / 6) * (i + 1) + offsetX;
        ctx.moveTo(startX, height);
        ctx.quadraticCurveTo(
          startX + Math.sin(tick + i) * 40,
          height * 0.5,
          startX + Math.cos(tick + i) * 60,
          0
        );
        ctx.stroke();
      }
      ctx.restore();

      // Layer 3: Drifting Golden Particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.y < 0) p.y = height;
        if (p.x < 0 || p.x > width) p.x = Math.random() * width;

        ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#d4af37';
        ctx.beginPath();
        ctx.arc(p.x + offsetX * 0.5, p.y + offsetY * 0.5, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
};
