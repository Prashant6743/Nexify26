"use client";
import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  twinkleOffset: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  life: number;
  maxLife: number;
}

export default function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const colors = ["#ffffff", "#e8e8ff", "#ffe8ff", "#e8fff8", "#C0FF00", "#B000FF"];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Generate stars
    const stars: Star[] = Array.from({ length: 280 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 2.2 + 0.2,
      opacity: Math.random() * 0.7 + 0.15,
      speed: Math.random() * 0.4 + 0.05,
      twinkleOffset: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    // Shooting stars
    const shootingStars: ShootingStar[] = [];

    const spawnShootingStar = () => {
      const maxLife = 80 + Math.random() * 60;
      shootingStars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.4,
        length: 80 + Math.random() * 120,
        speed: 6 + Math.random() * 6,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.4,
        opacity: 1,
        life: 0,
        maxLife,
      });
    };

    let shootingStarTimer = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.012;
      shootingStarTimer++;

      if (shootingStarTimer > 140 + Math.random() * 100) {
        spawnShootingStar();
        shootingStarTimer = 0;
      }

      // Draw stars
      stars.forEach((star) => {
        const twinkle = Math.sin(time * star.speed * 2 + star.twinkleOffset) * 0.4 + 0.6;
        const opacity = star.opacity * twinkle;
        const size = star.size * (0.8 + twinkle * 0.2);

        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.fillStyle = star.color;
        ctx.shadowBlur = star.size > 1.5 ? 10 : 0;
        ctx.shadowColor = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Draw + update shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.life++;
        const progress = s.life / s.maxLife;
        s.opacity = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;

        const headX = s.x + Math.cos(s.angle) * s.speed * s.life;
        const headY = s.y + Math.sin(s.angle) * s.speed * s.life;
        const tailX = headX - Math.cos(s.angle) * s.length;
        const tailY = headY - Math.sin(s.angle) * s.length;

        const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
        grad.addColorStop(0, `rgba(255,255,255,0)`);
        grad.addColorStop(0.6, `rgba(200,180,255,${s.opacity * 0.5})`);
        grad.addColorStop(1, `rgba(255,255,255,${s.opacity})`);

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(headX, headY);
        ctx.stroke();
        ctx.restore();

        if (s.life >= s.maxLife) shootingStars.splice(i, 1);
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.85 }}
    />
  );
}
