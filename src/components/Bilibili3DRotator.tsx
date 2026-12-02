import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useTransform, useSpring, useScroll } from 'motion/react';
import { Layers, Play } from 'lucide-react';

interface VideoCard {
  id: string;
  title: string;
  category: string;
  videoUrl: string;
  mediaType?: 'video' | 'image';
  accent: string;
}

export default function Bilibili3DRotator() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  // High-end atmospheric motion video cards for the curated 3D card deck
  const videoCards: VideoCard[] = [
    {
      id: 'v-1',
      title: 'Cairo',
      category: 'EGYPT // NORTH AFRICA',
      videoUrl: 'https://fastly.jsdelivr.net/gh/liyoui721-dot/images/motion-yiwen-013.mp4',
      mediaType: 'video',
      accent: 'from-accent to-violet-700',
    },
    {
      id: 'v-2',
      title: 'Manila.',
      category: 'PHILIPPINES // ASIA',
      videoUrl: 'https://fastly.jsdelivr.net/gh/liyoui721-dot/images/motion-017.mp4',
      mediaType: 'video',
      accent: 'from-violet-500 to-violet-600',
    },
    {
      id: 'v-3',
      title: '.olzo',
      category: 'MODERNIST ARCHITECTURE',
      videoUrl: 'https://fastly.jsdelivr.net/gh/liyoui721-dot/images/motion-061.mp4',
      mediaType: 'video',
      accent: 'from-emerald-400 to-teal-600',
    },
    {
      id: 'v-4',
      title: 'Kyoto',
      category: 'TEMPLE LANDSCAPE // JAPAN',
      videoUrl: 'https://fastly.jsdelivr.net/gh/liyoui721-dot/images/motion-062.mp4',
      mediaType: 'video',
      accent: 'from-pink-500 to-rose-600',
    },
    {
      id: 'v-5',
      title: 'Berlin',
      category: 'URBAN VIBES // GERMANY',
      videoUrl: 'https://fastly.jsdelivr.net/gh/liyoui721-dot/images/motion-069.mp4',
      mediaType: 'video',
      accent: 'from-yellow-400 to-amber-500',
    },
    {
      id: 'v-6',
      title: 'Paris',
      category: 'CHIC DISTRICT // FRANCE',
      videoUrl: 'https://fastly.jsdelivr.net/gh/liyoui721-dot/images/motion-015.mp4',
      mediaType: 'video',
      accent: 'from-purple-500 to-violet-600',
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

  // Hover-to-Play Video Controller:
  // Default is static first frame cover. Only the hovered card plays video.
  // When mouse leaves or hovers another card, the previous video pauses immediately.
  const handleCardMouseEnter = useCallback((idx: number) => {
    setActiveIndex(idx);
    setPlayingIndex(idx);
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === idx) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  }, []);

  const handleCardMouseLeave = useCallback((idx: number) => {
    setActiveIndex(null);
    setPlayingIndex(null);
    const video = videoRefs.current[idx];
    if (video) {
      video.pause();
    }
  }, []);

  // Pause all videos when window blurs or page unloads
  useEffect(() => {
    const handleBlur = () => {
      videoRefs.current.forEach((v) => v?.pause());
      setPlayingIndex(null);
    };
    window.addEventListener('blur', handleBlur);
    return () => window.removeEventListener('blur', handleBlur);
  }, []);

  // Scroll-linked progress: Tracks this container's progression through the viewport
  // As long as the container is in its sticky duration, scrollYProgress smoothly runs from 0 to 1
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Apply responsive spring physics to scroll progress for fluid, prompt kinetic rotation
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 28,
    stiffness: 95,
    mass: 0.8,
    restDelta: 0.001,
  });

  // Shift the entire 3D wrapper dynamically to perfectly offset the staircase descent,
  // with a positive vertical bias (+40px desktop, +15px mobile) to ensure the active card
  // has generous headroom below the top header and sits gracefully centered in the viewport.
  const spacing = isMobile ? 35 : 80;
  const halfYShift = (5 * spacing) / 2;
  const verticalBias = isMobile ? 15 : 40; 
  const sceneYOffset = useTransform(
    smoothProgress,
    [0, 1],
    [halfYShift + verticalBias, -halfYShift + verticalBias]
  );

  return (
    <section 
      ref={containerRef}
      style={{ height: isMobile ? '220vh' : '300vh' }}
      className="relative w-full bg-[#020204] border-t border-b border-white/10"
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
              <span>03 // YIWEN_MOTION_LAB</span>
            </div>
            <h3 className="font-sans font-black text-xl md:text-2xl text-white tracking-tighter uppercase leading-none">
              HTML高级MG动画模板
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
                  className="absolute pointer-events-auto cursor-pointer group"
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
                  onMouseEnter={() => handleCardMouseEnter(idx)}
                  onMouseLeave={() => handleCardMouseLeave(idx)}
                  onClick={() => {
                    if (playingIndex === idx) {
                      handleCardMouseLeave(idx);
                    } else {
                      handleCardMouseEnter(idx);
                    }
                  }}
                >
                  <div
                    className="w-full h-full relative"
                    style={{
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {/* CARD FRONT SIDE (Facing Outwards) */}
                    <div 
                      className={`absolute inset-0 w-full h-full rounded-[24px] ${
                        playingIndex === idx
                          ? 'border-2 border-pink-500/80 shadow-[0_20px_50px_rgba(236,72,153,0.3)]'
                          : 'border border-white/20 shadow-[0_15px_40px_rgba(0,0,0,0.8)]'
                      } overflow-hidden bg-zinc-950 will-change-transform transition-all duration-300`}
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(0deg) translateZ(1px)',
                      }}
                    >
                      {card.mediaType === 'video' ? (
                        <>
                          <video
                            ref={(el) => {
                              videoRefs.current[idx] = el;
                            }}
                            src={card.videoUrl}
                            muted
                            loop
                            playsInline
                            preload="auto"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover transform-gpu pointer-events-none"
                          />
                          {/* Subtle hover prompt badge (hidden when playing) */}
                          <div 
                            className={`absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center space-x-1.5 transition-opacity duration-300 pointer-events-none ${
                              playingIndex === idx ? 'opacity-0 scale-95' : 'opacity-80 group-hover:opacity-100'
                            }`}
                          >
                            <Play className="w-2.5 h-2.5 text-white/80 fill-white/80" />
                            <span className="font-mono text-[9px] text-white/70 tracking-wider">HOVER TO PLAY</span>
                          </div>
                        </>
                      ) : (
                        <img
                          src={card.videoUrl}
                          alt={card.title}
                          className="w-full h-full object-cover transform-gpu"
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </div>

                    {/* CARD BACK SIDE */}
                    <div 
                      className="absolute inset-0 w-full h-full rounded-[24px] border border-white/10 overflow-hidden bg-zinc-950/90 backdrop-blur-md will-change-transform"
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg) translateZ(1px)',
                      }}
                    >
                      {/* Stylized minimal tech back cover without running a redundant second video decoding pipeline */}
                      <div className="w-full h-full flex flex-col justify-between p-6 text-white/70">
                        <div className="flex justify-between items-center text-[10px] font-mono tracking-widest text-pink-500">
                          <span>MOTION_SPEC_0{idx + 1}</span>
                          <span className="w-2 h-2 rounded-full bg-pink-500/80 animate-pulse" />
                        </div>
                        <div className="space-y-1">
                          <p className="font-mono text-xs text-white font-bold tracking-wider">{card.title}</p>
                          <p className="font-mono text-[9px] text-zinc-400 uppercase">{card.category}</p>
                        </div>
                        <div className="pt-3 border-t border-white/10 flex justify-between text-[9px] font-mono text-zinc-500">
                          <span>FPS: 60</span>
                          <span>HARDWARE ACCELERATED</span>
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
