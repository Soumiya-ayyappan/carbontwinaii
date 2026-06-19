import React, { useEffect, useRef } from 'react';
import { useCarbonTwin } from '../context/CarbonTwinContext';

export const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useCarbonTwin();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Re-adjust sizing on window resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle class
    class Particle {
      x: number = 0;
      y: number = 0;
      size: number = 0;
      speedX: number = 0;
      speedY: number = 0;
      color: string = '';
      opacity: number = 0;
      fadeSpeed: number = 0;

      constructor() {
        this.reset();
        this.y = Math.random() * height; // initial spread
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + 10;
        this.size = Math.random() * 4 + 1.5;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = -(Math.random() * 0.5 + 0.2); // upward drift
        this.opacity = Math.random() * 0.5 + 0.1;
        this.fadeSpeed = Math.random() * 0.002 + 0.001;

        // Soft greens and blues
        const colors = theme === 'dark' 
          ? ['rgba(16, 185, 129,', 'rgba(59, 130, 246,', 'rgba(139, 92, 246,'] 
          : ['rgba(5, 150, 105,', 'rgba(37, 99, 235,', 'rgba(124, 58, 237,'];
        const chosen = colors[Math.floor(Math.random() * colors.length)];
        this.color = chosen;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap horizontal edges
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;

        // Reset if drifted off top
        if (this.y < -10) {
          this.reset();
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fillStyle = `${this.color}${this.opacity})`;
        context.shadowColor = theme === 'dark' ? '#10b981' : '#059669';
        context.shadowBlur = this.size * 2;
        context.fill();
      }
    }

    const maxParticles = 60;
    const particles: Particle[] = [];
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.shadowBlur = 0; // reset for general operations
      
      // Draw background glow blobs
      const gradient = ctx.createRadialGradient(
        width * 0.2, height * 0.3, 10,
        width * 0.2, height * 0.3, width * 0.4
      );
      if (theme === 'dark') {
        gradient.addColorStop(0, 'rgba(16, 185, 129, 0.04)');
        gradient.addColorStop(1, 'transparent');
      } else {
        gradient.addColorStop(0, 'rgba(16, 185, 129, 0.03)');
        gradient.addColorStop(1, 'transparent');
      }
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      const gradient2 = ctx.createRadialGradient(
        width * 0.8, height * 0.7, 10,
        width * 0.8, height * 0.7, width * 0.4
      );
      if (theme === 'dark') {
        gradient2.addColorStop(0, 'rgba(59, 130, 246, 0.04)');
        gradient2.addColorStop(1, 'transparent');
      } else {
        gradient2.addColorStop(0, 'rgba(37, 99, 235, 0.03)');
        gradient2.addColorStop(1, 'transparent');
      }
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, width, height);

      // Draw active particles
      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
};
