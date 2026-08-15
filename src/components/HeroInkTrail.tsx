import { useEffect, useRef } from 'react';

interface InkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number; // 1.0 -> 0.0
  decay: number;
}

export default function HeroInkTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<InkParticle[]>([]);
  const lastMouseRef = useRef({ x: -100, y: -100 });
  const isInsideHeroRef = useRef(false);
  const lastMoveTimeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      // Check if mouse is over the Hero container (#home)
      const heroElement = document.getElementById('home');
      if (!heroElement) return;

      const rect = heroElement.getBoundingClientRect();
      const inHero = (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      );

      isInsideHeroRef.current = inHero;

      if (!inHero) return;

      const now = Date.now();
      lastMoveTimeRef.current = now;

      const currentX = e.clientX;
      const currentY = e.clientY;

      if (lastMouseRef.current.x < 0) {
        lastMouseRef.current = { x: currentX, y: currentY };
      }

      const dx = currentX - lastMouseRef.current.x;
      const dy = currentY - lastMouseRef.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 2) {
        // Create continuous liquid trail along movement vector
        const steps = Math.min(Math.ceil(dist / 6), 15);
        const speedFactor = Math.min(dist / 10, 2.5);

        for (let i = 0; i < steps; i++) {
          const t = i / steps;
          const px = lastMouseRef.current.x + dx * t;
          const py = lastMouseRef.current.y + dy * t;

          // Main fluid ink blob (thicker & bolder)
          const baseRadius = (32 + Math.random() * 22) * (1 + speedFactor * 0.35);
          particlesRef.current.push({
            x: px + (Math.random() - 0.5) * 8,
            y: py + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * (0.8 + speedFactor * 0.35),
            vy: (Math.random() - 0.5) * (0.8 + speedFactor * 0.35),
            radius: baseRadius,
            life: 1.0,
            decay: 0.014 + Math.random() * 0.007, // ~1.3s to 2.0s
          });

          // Secondary micro splatter drops on faster motions
          if (speedFactor > 0.8 && Math.random() > 0.4) {
            const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.6;
            const splatterSpeed = (Math.random() * 2.5 + 1.5) * speedFactor;
            particlesRef.current.push({
              x: px,
              y: py,
              vx: Math.cos(angle) * splatterSpeed + (Math.random() - 0.5) * 1.5,
              vy: Math.sin(angle) * splatterSpeed + (Math.random() - 0.5) * 1.5,
              radius: 6 + Math.random() * 10,
              life: 1.0,
              decay: 0.018 + Math.random() * 0.01,
            });
          }
        }

        lastMouseRef.current = { x: currentX, y: currentY };
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.scale(dpr, dpr);

      const now = Date.now();
      const idleTime = lastMoveTimeRef.current > 0 ? now - lastMoveTimeRef.current : 0;

      // Calculate global fading multiplier when idle (> 1000ms) or when leaving Hero
      let idleFade = 1.0;
      if (idleTime > 1000) {
        idleFade = Math.max(0, 1.0 - (idleTime - 1000) / 800); // Fades out over 800ms
      }

      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94; // Fluid friction
        p.vy *= 0.94;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const effectiveLife = p.life * idleFade;
        const currentRadius = p.radius * Math.pow(Math.max(0, effectiveLife), 0.55);

        if (currentRadius > 0.5) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff'; // White in difference mode becomes black on white bg, inverted on text!
          ctx.fill();
        }
      }

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      {/* SVG Gooey Filter for Liquid Organic Ink Splatter Fusion */}
      <svg className="fixed top-0 left-0 w-0 h-0 pointer-events-none z-0" aria-hidden="true">
        <defs>
          <filter id="hero-ink-goo-filter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
              result="goo"
            />
          </filter>
        </defs>
      </svg>

      {/* Hero Canvas Layer */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-10 mix-blend-difference"
        style={{
          filter: 'url(#hero-ink-goo-filter)',
          WebkitFilter: 'url(#hero-ink-goo-filter)',
        }}
      />
    </>
  );
}
