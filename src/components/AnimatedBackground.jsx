import React, { useEffect, useRef } from 'react';

export const AnimatedBackground = ({ variant = 'default' }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const drawOrbs = () => {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      
      switch (variant) {
        case 'primary':
          gradient.addColorStop(0, 'rgba(26, 58, 82, 0.95)');
          gradient.addColorStop(1, 'rgba(26, 58, 82, 0.85)');
          break;
        case 'secondary':
          gradient.addColorStop(0, 'rgba(0, 212, 170, 0.1)');
          gradient.addColorStop(1, 'rgba(26, 58, 82, 0.15)');
          break;
        case 'accent':
          gradient.addColorStop(0, 'rgba(244, 162, 97, 0.1)');
          gradient.addColorStop(1, 'rgba(26, 58, 82, 0.15)');
          break;
        default:
          gradient.addColorStop(0, 'rgba(26, 58, 82, 0.05)');
          gradient.addColorStop(1, 'rgba(0, 212, 170, 0.05)');
      }

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Animated orbs
      const orbs = [
        { x: canvas.width * 0.2, y: canvas.height * 0.3, radius: 200, color: 'rgba(0, 212, 170, 0.15)' },
        { x: canvas.width * 0.8, y: canvas.height * 0.7, radius: 150, color: 'rgba(244, 162, 97, 0.1)' },
        { x: canvas.width * 0.5, y: canvas.height * 0.5, radius: 100, color: 'rgba(26, 58, 82, 0.1)' }
      ];

      orbs.forEach((orb, idx) => {
        const offsetX = Math.sin(time * 0.001 + idx) * 50;
        const offsetY = Math.cos(time * 0.0008 + idx) * 50;

        ctx.beginPath();
        ctx.fillStyle = orb.color;
        ctx.arc(orb.x + offsetX, orb.y + offsetY, orb.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.filter = 'blur(60px)';
      });

      ctx.filter = 'none';
    };

    const animate = () => {
      time++;
      drawOrbs();
      animationFrameId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ pointerEvents: 'none' }}
    />
  );
};
