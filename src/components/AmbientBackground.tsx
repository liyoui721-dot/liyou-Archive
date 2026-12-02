import { useEffect, useRef } from "react";

interface Orb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  originalRadius: number;
}

export default function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Initialize slow drifting abstract radial gradient orbs
    const orbs: Orb[] = [
      {
        x: width * 0.25,
        y: height * 0.3,
        vx: 0.3,
        vy: -0.2,
        radius: Math.min(width, height) * 0.45,
        originalRadius: Math.min(width, height) * 0.45,
        color: "rgba(161, 38, 255, 0.04)" // Violet glow
      },
      {
        x: width * 0.75,
        y: height * 0.4,
        vx: -0.2,
        vy: 0.3,
        radius: Math.min(width, height) * 0.5,
        originalRadius: Math.min(width, height) * 0.5,
        color: "rgba(13, 148, 136, 0.03)" // Teal glow
      },
      {
        x: width * 0.5,
        y: height * 0.8,
        vx: 0.15,
        vy: -0.15,
        radius: Math.min(width, height) * 0.55,
        originalRadius: Math.min(width, height) * 0.55,
        color: "rgba(124, 58, 237, 0.035)" // Violet glow
      },
      {
        x: width * 0.85,
        y: height * 0.85,
        vx: -0.25,
        vy: -0.25,
        radius: Math.min(width, height) * 0.4,
        originalRadius: Math.min(width, height) * 0.4,
        color: "rgba(220, 38, 38, 0.015)" // Warm red flare (extremely subtle)
      }
    ];

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      
      // Re-scale radii relative to screen width
      orbs.forEach((orb) => {
        orb.radius = Math.min(width, height) * (orb.originalRadius / 800);
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    const draw = () => {
      // Clear with deep absolute dark
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, width, height);

      // Interpolate mouse coordinates smoothly for lag-free motion
      const mouse = mouseRef.current;
      if (mouse.targetX !== -1000) {
        if (mouse.x === -1000) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
        } else {
          mouse.x += (mouse.targetX - mouse.x) * 0.08;
          mouse.y += (mouse.targetY - mouse.y) * 0.08;
        }
      } else {
        mouse.x = -1000;
        mouse.y = -1000;
      }

      // Update and draw orbs
      orbs.forEach((orb) => {
        // Drifting motion
        orb.x += orb.vx;
        orb.y += orb.vy;

        // Wall collisions
        if (orb.x < -orb.radius / 2) {
          orb.x = -orb.radius / 2;
          orb.vx *= -1;
        }
        if (orb.x > width + orb.radius / 2) {
          orb.x = width + orb.radius / 2;
          orb.vx *= -1;
        }
        if (orb.y < -orb.radius / 2) {
          orb.y = -orb.radius / 2;
          orb.vy *= -1;
        }
        if (orb.y > height + orb.radius / 2) {
          orb.y = height + orb.radius / 2;
          orb.vy *= -1;
        }

        // Mouse repelling interaction: push orb center slightly away from cursor
        if (mouse.x !== -1000) {
          const dx = orb.x - mouse.x;
          const dy = orb.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 400) {
            const force = (400 - dist) / 400; // 0 to 1
            const pushX = (dx / dist) * force * 45;
            const pushY = (dy / dist) * force * 45;
            
            // Render orb shifted with easing push
            const renderX = orb.x + pushX;
            const renderY = orb.y + pushY;

            const gradient = ctx.createRadialGradient(
              renderX, renderY, 0,
              renderX, renderY, orb.radius
            );
            gradient.addColorStop(0, orb.color);
            gradient.addColorStop(0.5, orb.color.replace("0.0", "0.005"));
            gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(renderX, renderY, orb.radius, 0, Math.PI * 2);
            ctx.fill();
            return;
          }
        }

        // Standard draw without mouse interaction
        const gradient = ctx.createRadialGradient(
          orb.x, orb.y, 0,
          orb.x, orb.y, orb.radius
        );
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(0.5, orb.color.replace("0.0", "0.005"));
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Render a very subtle electronic tech-mesh pattern of grid points at the edges
      ctx.strokeStyle = "rgba(255, 255, 255, 0.008)";
      ctx.lineWidth = 1;
      const gridSize = 100;
      
      // Draw grid coordinates lines (very light, high-tech wireframe style)
      ctx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
