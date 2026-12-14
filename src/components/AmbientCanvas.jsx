import React, { useEffect, useRef } from 'react';

export default function AmbientCanvas({ intensity = 'normal' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = intensity === 'high' ? 65 : 42;
    const particles = Array.from({ length: count }, (_, i) => {
      const types = ['star', 'snow', 'heart', 'petal'];
      const type = types[i % types.length];
      return {
        type,
        x: Math.random() * width,
        y: Math.random() * height,
        size: type === 'star' ? Math.random() * 2.5 + 1.5 : Math.random() * 6 + 4,
        speedY: type === 'heart' ? -(Math.random() * 0.4 + 0.25) : Math.random() * 0.55 + 0.2,
        speedX: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.55 + 0.25,
        pulse: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
      };
    });

    const drawHeart = (x, y, size, opacity) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(182, 154, 232, ${opacity})`;
      ctx.beginPath();
      const s = size * 0.6;
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.4, s * 0.6, 0, s * 1.4);
      ctx.bezierCurveTo(s * 1.4, s * 0.6, s, -s * 0.5, 0, s * 0.3);
      ctx.fill();
      ctx.restore();
    };

    const drawPetal = (x, y, size, rot, opacity) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = `rgba(233, 221, 251, ${opacity})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.8, size * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.speedX + Math.sin(p.pulse) * 0.15;
        p.y += p.speedY;
        p.pulse += 0.02;
        p.rotation += p.rotSpeed;

        if (p.speedY > 0 && p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        } else if (p.speedY < 0 && p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        const twinkle = p.opacity * (0.65 + 0.35 * Math.sin(p.pulse));

        if (p.type === 'star') {
          ctx.fillStyle = `rgba(232, 214, 174, ${twinkle})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'snow') {
          ctx.fillStyle = `rgba(255, 255, 255, ${twinkle * 0.85})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'heart') {
          drawHeart(p.x, p.y, p.size, twinkle);
        } else {
          drawPetal(p.x, p.y, p.size, p.rotation, twinkle * 0.9);
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
