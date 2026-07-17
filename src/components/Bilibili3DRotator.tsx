import { useRef, useEffect, useState } from 'react';
import { motion, useTransform, useSpring, useMotionValue } from 'motion/react';
import { Sparkles, Layers } from 'lucide-react';

interface VideoCard {
  id: string;
  title: string;
  category: string;
  videoUrl: string; // We keep this name to avoid type errors and safely load Unsplash images
  accent: string;
}

export default function Bilibili3DRotator() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // High-end atmospheric photography for the curated 3D card deck (inspired by 'Cairo', 'Manila', 'olzo')
  const videoCards: VideoCard[] = [
    {
      id: 'v-1',
      title: 'Cairo',
      category: 'EGYPT // NORTH AFRICA',
      videoUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=1000&auto=format&fit=crop',
      accent: 'from-amber-500 to-orange-600',
    },
    {
      id: 'v-2',
      title: 'Manila.',
      category: 'PHILIPPINES // ASIA',
      videoUrl: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=1000&auto=format&fit=crop',
      accent: 'from-cyan-500 to-blue-600',
    },
    {
      id: 'v-3',
      title: '.olzo',
      category: 'MODERNIST ARCHITECTURE',
      videoUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop',
      accent: 'from-emerald-400 to-teal-600',
    },
    {
      id: 'v-4',
      title: 'Kyoto',
      category: 'TEMPLE LANDSCAPE // JAPAN',
      videoUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000&auto=format&fit=crop',
      accent: 'from-pink-500 to-rose-600',
    },
    {
      id: 'v-5',
      title: 'Berlin',
      category: 'URBAN VIBES // GERMANY',
      videoUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop',
      accent: 'from-yellow-400 to-amber-500',
    },
    {
      id: 'v-6',
      title: 'Paris',
      category: 'CHIC DISTRICT // FRANCE',
      videoUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop',
      accent: 'from-purple-500 to-indigo-600',
    },
  ];

  // Responsive layout state to adjust card size and spacing
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Standalone motion value for manually controlled progress (completely scroll-locked)
  const manualProgress = useMotionValue(0);

  // Apply smooth heavy spring physics to manual progress for premium kinetic weight and 100% lag-free rotation
  const smoothProgress = useSpring(manualProgress, {
    damping: 55,     // High damping for ultra-smooth deceleration and fluid resistance
    stiffness: 65,   // Lower stiffness for a slower, graceful response
    mass: 1.4,       // High mass for professional, heavy kinetic weight
  });

  // Shift the entire 3D wrapper upwards dynamically to perfectly offset the staircase descent,
  // and apply a vertical upward bias (e.g. -110px on desktop, -60px on mobile) to elevate the active card
  // so it stays perfectly visual-centered (eye-level) and doesn't get pushed too far down.
  const spacing = isMobile ? 35 : 85;
  const halfYShift = (5 * spacing) / 2; // Spacing is 35 on mobile, 85 on desktop
  const verticalBias = isMobile ? -60 : -110; 
  const sceneYOffset = useTransform(
    smoothProgress,
    [0, 1],
    [halfYShift + verticalBias, -halfYShift + verticalBias]
  );

  // Elite, responsive Scroll Lock and Intercept Hook
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let touchStartY = 0;

    const handleWheel = (e: WheelEvent) => {
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const containerAbsoluteTop = window.scrollY + rect.top;

      // We only lock when the sticky child container is pinned at the top of the viewport
      const isStickyActive = rect.top <= 20 && rect.bottom >= viewportHeight - 20;
      if (!isStickyActive) return;

      const current = manualProgress.get();
      const delta = e.deltaY;

      const isRotating = current > 0 && current < 1;
      const isStartingDown = current === 0 && delta > 0;
      const isEndingUp = current === 1 && delta < 0;

      const shouldLock = isRotating || isStartingDown || isEndingUp;

      if (shouldLock) {
        if (e.cancelable) {
          e.preventDefault();
        }

        // Snap and lock the page scroll to the container's top pin point with zero drift
        window.scrollTo({ top: containerAbsoluteTop, behavior: 'auto' });

        // Normalize step size for trackpad and mechanical mouse wheel compatibility
        const baseStep = isMobile ? 0.015 : 0.006;
        const step = baseStep * (Math.abs(delta) * 0.05 + 0.5);
        const clampedStep = Math.min(0.04, Math.max(0.002, step));

        let nextProgress = current;
        if (delta > 0) {
          nextProgress = Math.min(1, current + clampedStep);
        } else {
          nextProgress = Math.max(0, current - clampedStep);
        }

        manualProgress.set(nextProgress);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const containerAbsoluteTop = window.scrollY + rect.top;

      const isStickyActive = rect.top <= 20 && rect.bottom >= viewportHeight - 20;
      if (!isStickyActive) return;

      const current = manualProgress.get();
      const currentY = e.touches[0].clientY;
      const delta = touchStartY - currentY; // positive is swiping up (scrolling down)
      touchStartY = currentY;

      const isRotating = current > 0 && current < 1;
      const isStartingDown = current === 0 && delta > 0;
      const isEndingUp = current === 1 && delta < 0;

      const shouldLock = isRotating || isStartingDown || isEndingUp;

      if (shouldLock) {
        if (e.cancelable) {
          e.preventDefault();
        }

        window.scrollTo({ top: containerAbsoluteTop, behavior: 'auto' });

        const baseStep = isMobile ? 0.008 : 0.006;
        const step = baseStep * (Math.abs(delta) * 0.08 + 0.5);
        const clampedStep = Math.min(0.05, Math.max(0.002, step));

        let nextProgress = current;
        if (delta > 0) {
          nextProgress = Math.min(1, current + clampedStep);
        } else {
          nextProgress = Math.max(0, current - clampedStep);
        }

        manualProgress.set(nextProgress);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isMobile]);

  return (
    <section 
      ref={containerRef}
      style={{ height: '1200px' }}
      className="relative w-full bg-[#020204] border-t border-b border-white/10 overflow-hidden"
    >
      {/* Absolute Dynamic Digital Backdrop Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-500/[0.02] rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-pink-500/[0.02] rounded-full blur-[150px] pointer-events-none" />

      {/* Sticky Camera Viewport for 3D Perspective Scene */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between items-center py-12 px-6 overflow-visible">
        
        {/* Top Floating Tech Specs Bar */}
        <div className="w-full max-w-[1600px] flex flex-col md:flex-row justify-between items-start md:items-center gap-4 z-20">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-pink-500 font-mono text-xs tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-pink-500 animate-ping" />
              <span>03 // KINETIC 3D LAB</span>
            </div>
            <h3 className="font-sans font-black text-xl md:text-2xl text-white tracking-tighter uppercase leading-none">
              3D SPIRAL STAIRCASE CAROUSEL
            </h3>
          </div>

          {/* Interactive controls info */}
          <div className="flex items-center space-x-3 bg-white/[0.02] border border-white/5 backdrop-blur-md px-4 py-1.5 rounded-full text-zinc-400 font-mono text-[10px] tracking-wider uppercase">
            <Layers className="w-3.5 h-3.5 text-pink-500" />
            <span>Curated Photography Deck</span>
          </div>
        </div>

        {/* The 3D Scene Wrapper (centered 50% 50% horizontally & vertically) */}
        <div 
          className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none z-10"
          style={{
            perspective: '1500px', // Stronger 3D lens perspective
            perspectiveOrigin: '50% 50%', // Centered projection point
          }}
        >
          {/* Inner transform-style: preserve-3d canvas */}
          <motion.div 
            className="relative w-full h-full flex items-center justify-center"
            style={{ 
              transformStyle: 'preserve-3d',
              y: sceneYOffset
            }}
          >
            {videoCards.map((card, idx) => {
              // 6-card calculation. Each card is spaced evenly on a circle.
              const angleOffset = (idx * (360 / videoCards.length));
              
              // Frame-based scroll hooks using useTransform:
              // 1. Rotation angle around central vertical axis (Y axis)
              // To end exactly with Card 5 in front (angle 0) at the bottom of the scroll, we rotate by 300 degrees instead of 360.
              // This aligns all 6 cards precisely with progress and prevents looping back or drifting out of range.
              const angle = useTransform(
                smoothProgress,
                [0, 1],
                [angleOffset, angleOffset - 300]
              );

              // 2. Vertical position (Y offset) to create the staircase descent.
              // Center the overall staircase around y=0, so sceneYOffset can perfectly counteract it.
              const yPos = (idx - 2.5) * spacing;

              // 3. X orbit position based on circular math with generous, elegant spacing (referencing Image 2 to prevent card overlap)
              const radius = isMobile ? 150 : 520;
              const xPos = useTransform(angle, (a) => {
                const rad = (a * Math.PI) / 180;
                return Math.sin(rad) * radius;
              });

              // 4. Z depth position proportional to the orbit radius for clear perspective
              const zRadius = isMobile ? 100 : 360;
              const zPos = useTransform(angle, (a) => {
                const rad = (a * Math.PI) / 180;
                return Math.cos(rad) * zRadius;
              });

              // 5. Dynamic scale to emphasize distance
              const scale = useTransform(
                angle,
                (a) => {
                  const rad = (a * Math.PI) / 180;
                  const cosVal = Math.cos(rad); // Front is cos=1, back is cos=-1
                  return isMobile ? (0.82 + cosVal * 0.18) : (0.75 + cosVal * 0.25);
                }
              );

              // 6. Custom CSS 3D styles calculated per frame
              return (
                <motion.div
                  key={card.id}
                  className="absolute pointer-events-auto cursor-pointer"
                  style={{
                    width: isMobile ? '280px' : '480px',
                    height: isMobile ? '175px' : '300px',
                    transformStyle: 'preserve-3d',
                    x: xPos,
                    y: yPos,
                    z: zPos,
                    rotateY: angle,
                    scale: scale,
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <div
                    className="w-full h-full relative"
                    style={{
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {/* Dynamic glow mesh behind card */}
                    <div className={`absolute -inset-1.5 bg-gradient-to-r ${card.accent} rounded-2xl blur-xl opacity-20 group-hover:opacity-50 transition-opacity duration-300 pointer-events-none -z-10`} />

                    {/* CARD FRONT SIDE (Facing Outwards) */}
                    <div 
                      className="absolute inset-0 w-full h-full rounded-[28px] border-2 border-white/10 overflow-hidden bg-zinc-950 shadow-[0_25px_60px_rgba(0,0,0,0.85)]"
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(0deg) translateZ(1px)',
                      }}
                    >
                      {/* High quality Photography Card Background */}
                      <img
                        src={card.videoUrl}
                        alt={card.title}
                        className="w-full h-full object-cover filter brightness-[0.7] hover:brightness-[0.85] transition-all duration-500 scale-100 hover:scale-105"
                        referrerPolicy="no-referrer"
                      />

                      {/* Premium Overlay Gradients */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 pointer-events-none" />
                      
                      {/* Centered Typography Title (precisely matching Photo 1) */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 pointer-events-none">
                        <h4 className="font-sans font-black text-3xl md:text-[52px] text-white tracking-widest text-center select-none capitalize drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
                          {card.title}
                        </h4>
                      </div>
                      
                      {/* Tech coordinates/metadata label in card corner */}
                      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center pointer-events-none">
                        <div className="space-y-0.5">
                          <span className="block font-mono text-[9px] text-white/50 tracking-widest uppercase">{card.category}</span>
                        </div>
                        <Sparkles className="w-4 h-4 text-white/40" />
                      </div>
                    </div>

                    {/* CARD BACK SIDE (Perfect mirrored editorial spec details!) */}
                    <div 
                      className="absolute inset-0 w-full h-full rounded-[28px] border border-white/15 overflow-hidden bg-zinc-950 shadow-[0_25px_60px_rgba(0,0,0,0.85)]"
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg) translateZ(1px)',
                      }}
                    >
                      {/* High quality Photography Card Background (SAME PHOTO AS FRONT) */}
                      <img
                        src={card.videoUrl}
                        alt={card.title}
                        className="absolute inset-0 w-full h-full object-cover filter brightness-[0.45] transition-all duration-500 scale-100 hover:scale-105"
                        referrerPolicy="no-referrer"
                      />

                      {/* Premium dark gradient overlay for text readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30 pointer-events-none z-10" />

                      {/* Specs content container absolute above image */}
                      <div className="absolute inset-0 p-6 flex flex-col justify-between z-20 text-white">
                        <div className="flex justify-between items-start">
                          <span className="font-mono text-[9px] text-zinc-400 tracking-widest uppercase">LAB SPECIFICATION SHEET</span>
                          <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                        </div>

                        <div className="space-y-3">
                          <h5 className="font-sans font-black text-2xl text-white tracking-tight uppercase">
                            {card.title}
                          </h5>
                          <p className="font-sans text-xs text-zinc-300 leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                            Visual mapping template utilizing spatial depth transformations, inertial spring matrices, and custom typography anchors.
                          </p>
                        </div>

                        <div className="pt-4 border-t border-white/10 flex justify-between items-center text-[9px] font-mono text-zinc-400">
                          <span>SYS_ID: 0{idx + 1}</span>
                          <span>GRID_COORDS: 45.10.88</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Scroll Indicator Guidance */}
        <motion.div 
          className="w-full flex justify-center items-center z-20"
          style={{ opacity: useTransform(smoothProgress, [0, 0.25], [1, 0]) }}
        >
          <div className="flex flex-col items-center space-y-2">
            <span className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase animate-pulse">
              向下滚动页面触发 3D 旋转楼梯动效
            </span>
            <div className="w-[1px] h-10 bg-gradient-to-b from-pink-500 to-transparent" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
