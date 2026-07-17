import { useEffect, useRef } from 'react';
import { ArrowDown, Radio } from 'lucide-react';
import { motion } from 'motion/react';
import RollingButton from './RollingButton';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      targetAlpha: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.size = Math.random() * 1.5 + 0.5;
        this.alpha = Math.random() * 0.5;
        this.targetAlpha = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Breathe alpha
        this.alpha += (this.targetAlpha - this.alpha) * 0.01;
        if (Math.abs(this.alpha - this.targetAlpha) < 0.02) {
          this.targetAlpha = Math.random() * 0.5 + 0.1;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(249, 115, 22, ${this.alpha})`;
        ctx.fill();
      }
    }

    const particles: Particle[] = Array.from({ length: 80 }, () => new Particle());

    const drawGrid = () => {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.015)';
      ctx.lineWidth = 1;
      const gridSize = 60;

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    const animate = () => {
      ctx.fillStyle = 'rgba(5, 5, 8, 0.2)'; // trail effect
      ctx.fillRect(0, 0, width, height);

      drawGrid();

      // Ambient orange center glow
      const grad = ctx.createRadialGradient(
        width / 2,
        height / 2,
        10,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.5
      );
      grad.addColorStop(0, 'rgba(249, 115, 22, 0.05)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Render particles
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-[#050508]">
      {/* Interactive Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Decorative radial overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-[1700px] mx-auto px-6 flex flex-col items-center">
        {/* Live Signal Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-mono tracking-widest uppercase mb-8"
        >
          <Radio className="w-3 h-3 animate-pulse" />
          <span>PORTFOLIO v2.0 - ONLINE</span>
        </motion.div>

        {/* Big Displays */}
        <motion.h1
          initial={{ 
            opacity: 0.1, 
            y: -120, 
            scale: 0.6 
          }}
          animate={{ 
            opacity: [0.1, 0.5, 0.5, 1],
            y: [-120, 0, 0, 0],
            scale: [0.6, 0.6, 0.6, 1]
          }}
          transition={{
            duration: 2.6,
            times: [0, 0.35, 0.55, 1],
            ease: [0.16, 1, 0.3, 1]
          }}
          className="font-display font-bold text-5xl md:text-8xl lg:text-[110px] text-white tracking-tighter leading-none mb-6 max-w-4xl relative select-none"
        >
          KINETIC <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-200">MOTION</span> LAB

          {/* White Sweep Overlay */}
          <motion.span
            className="absolute inset-0 pointer-events-none select-none text-transparent bg-clip-text font-display font-bold text-5xl md:text-8xl lg:text-[110px] tracking-tighter leading-none"
            style={{
              backgroundImage: 'linear-gradient(120deg, transparent 35%, rgba(255,255,255,1) 50%, transparent 65%)',
              backgroundSize: '300% 100%',
              backgroundRepeat: 'no-repeat',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
            animate={{
              backgroundPosition: ['150% 0%', '-150% 0%']
            }}
            transition={{
              delay: 1.5,
              duration: 1.4,
              ease: "easeInOut"
            }}
          >
            KINETIC MOTION LAB
          </motion.span>
        </motion.h1>

        {/* Subtitles */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-sans text-xs md:text-sm text-zinc-400 tracking-[0.3em] uppercase max-w-xl leading-relaxed mb-12"
        >
          易文的个人作品集 —— 专注高阶 HTML 动效模版、动态图形交互与全息黑胶视觉引擎
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
        >
          <RollingButton
            href="#projects"
            variant="primary"
            className="rounded-full"
          >
            EXPLORE WORKS
          </RollingButton>
          <RollingButton
            href="#lab"
            variant="outline"
            className="rounded-full"
          >
            CREATIVE MOTION LAB
          </RollingButton>
        </motion.div>
      </div>

      {/* Scroll Down Hint */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2 text-zinc-500 hover:text-orange-400 transition-colors duration-300 cursor-pointer z-20">
        <span className="font-mono text-[9px] uppercase tracking-[0.2em]">向下滚动</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  );
}
