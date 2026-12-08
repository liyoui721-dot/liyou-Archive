import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Sparkles, Compass } from 'lucide-react';
import IntroSeam from './IntroSeam';
import { useStickyHeight } from '../useStickyHeight';

interface PreviewProject {
  id: string;
  num: string;
  title: string;
  category: string;
  role: string;
  tech: string[];
  image: string;
}

export default function ProjectPreview() {
  const projects: PreviewProject[] = [
    {
      id: 'prev-1',
      num: '01',
      title: '哔哩哔哩 花生 AI 生产库',
      category: '体验设计 & UI设计 & 高级动效 & AI源头调优',
      role: 'PROMPT ENGINEER & DESIGNER',
      tech: ['Claude AI', 'HTML5 Canvas', 'GSAP', 'SVG'],
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-peanut-fengmian.jpg',
    },
    {
      id: 'prev-2',
      num: '02',
      title: '2345AI MART APP&王牌智剪UI改版设计',
      category: '1-N视觉定义 & UI设计',
      role: 'LEAD PRODUCT DESIGNER',
      tech: ['Figma UI', 'C4D', 'Component Specs'],
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/aimart-fengmian.png',
    },
    {
      id: 'prev-3',
      num: '03',
      title: '小卡健康APP改版重设计&IP设计',
      category: '全链路设计 & IP设计',
      role: 'CHARACTER ILLUSTRATOR',
      tech: ['Mascot Styling', 'Micro-Interactions', 'UX Audit'],
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/xiaokabeijing.png',
    },
    {
      id: 'prev-4',
      num: '04',
      title: '小卡健康运营设计',
      category: '需求解读 & 视觉搭建',
      role: 'FRONTEND DESIGNER',
      tech: ['WebGL Shaders', 'Creative Coding', 'React 3D'],
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/yunying-1.jpg',
    }
  ];

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: entryProgress } = useScroll({ target: sectionRef, offset: ['start end', 'start start'] });
  const [isTouch, setIsTouch] = useState(false);

  // Motion values for tracking cursor within the container
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Springs for lagging cursor trailing physics
  const springConfig = { damping: 28, stiffness: 220, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Dynamic rotation values based on mouse velocity for playful organic feel
  const rotateX = useMotionValue(0);
  const smoothRotate = useSpring(rotateX, { damping: 18, stiffness: 90 });

  useEffect(() => {
    // Detect mobile touch devices safely
    const hasTouch = window.matchMedia('(pointer: coarse)').matches;
    setIsTouch(hasTouch);
  }, []);

  useStickyHeight(sectionRef);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Relative coordinates within the container
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    mouseX.set(x);
    mouseY.set(y);

    // Calculate rotation based on velocity direction
    if (e.movementX) {
      const targetRotation = Math.max(Math.min(e.movementX * 0.4, 12), -12);
      rotateX.set(targetRotation);
    }
  };

  const handleMouseLeave = () => {
    setHoveredIdx(null);
    rotateX.set(0);
  };

  return (
    <section ref={sectionRef} id="project-preview" className="project-preview-light py-24 text-black">
      <IntroSeam progress={entryProgress} color="white" />

      <div className="relative max-w-[1700px] mx-auto px-6 md:px-12">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left column: title, legend, and PDF link */}
          <div className="lg:col-span-4 space-y-8 lg:flex lg:flex-col lg:self-stretch lg:pb-10">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-accent-strong font-mono text-xs tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                <span>02 // PORTFOLIO PREVIEW LAB</span>
              </div>
              <h2 className="font-display font-black text-4xl md:text-5xl text-black tracking-tighter uppercase leading-none">
                CREATIVE<br />
                EXPERIMENTS
              </h2>
            </div>

            <p className="font-sans text-xs md:text-sm text-zinc-700 leading-relaxed max-w-sm">
              项目经历目录（无跳转，提供动效与视觉概念预览）。将极致的视觉设计深度融入前端运行逻辑
            </p>

            <div className="flex flex-col items-start gap-4 lg:grow">
              {!isTouch && (
                <div className="inline-flex items-center space-x-3 px-4 py-2.5 rounded-full border border-black/10 bg-black/[0.025] text-zinc-800 font-mono text-[10px] tracking-wider uppercase select-none">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                    className="flex items-center justify-center"
                  >
                    <Compass className="w-3.5 h-3.5 text-accent-strong" />
                  </motion.div>
                  <span>在右侧列表滑动触发浮空图像卡</span>
                </div>
              )}
              <a
                href="/portfolio.pdf"
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center gap-3 rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-strong lg:mt-auto"
              >
                查看作品集 PDF
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive List Container */}
          <div 
            className="lg:col-span-8 relative"
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* 4 Projects Rows */}
            <div className="border-t border-black/15 divide-y divide-black/15" data-cursor="none">
              {projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="group relative py-8 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-none select-none transition-colors duration-300"
                  onMouseEnter={() => setHoveredIdx(idx)}
                >
                  {/* Left block of the row: Num + Title */}
                  <div className="flex items-start md:items-center gap-6 md:gap-10">
                    <span className="font-mono text-sm md:text-base text-zinc-600 group-hover:text-accent-strong transition-colors duration-300">
                      {proj.num}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-sans font-black text-lg md:text-2xl text-zinc-800 group-hover:text-black transition-colors duration-300 leading-none">
                        {proj.title}
                      </h3>
                      <p className="font-sans text-xs text-zinc-700 group-hover:text-zinc-950 transition-colors duration-300">
                        {proj.category}
                      </p>
                    </div>
                  </div>

                  {/* Right block of the row: Role + Icon */}
                  <div className="flex items-center justify-between md:justify-end gap-10 md:text-right">
                    <div className="space-y-1 md:text-right">
                      <span className="block font-mono text-[9px] tracking-widest text-zinc-600 group-hover:text-accent-strong/80 transition-colors duration-300">
                        {proj.role}
                      </span>
                      <div className="flex gap-1.5 md:justify-end mt-1">
                        {proj.tech.slice(0, 2).map((t, tIdx) => (
                          <span 
                            key={tIdx} 
                            className="font-mono text-[9px] text-zinc-700 group-hover:text-zinc-950 bg-zinc-100 border border-black/10 px-2 py-0.5 rounded transition-colors"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center text-zinc-600 group-hover:text-black group-hover:border-accent/50 group-hover:rotate-45 transition-all duration-300">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Absolute subtle background hover reveal */}
                  <div className="absolute inset-0 bg-black/[0.025] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
              ))}
            </div>

            {/* Custom Floating Card Follower - Only rendered/shown on non-touch desktop screens */}
            {!isTouch && (
              <motion.div
                className="absolute pointer-events-none z-50 overflow-hidden rounded-2xl border border-white/20 bg-zinc-950 shadow-[0_30px_70px_rgba(0,0,0,0.8)]"
                style={{
                  left: smoothX,
                  top: smoothY,
                  width: 320,
                  height: 195,
                  x: '-50%',
                  y: '-50%',
                  rotate: smoothRotate,
                  originX: 0.5,
                  originY: 0.5,
                }}
                animate={{
                  scale: hoveredIdx !== null ? 1 : 0,
                  opacity: hoveredIdx !== null ? 1 : 0,
                }}
                transition={{
                  type: 'spring',
                  damping: 25,
                  stiffness: 200,
                  mass: 0.5,
                }}
              >
                {/* Image Stack inside card container with crossfade */}
                <div className="relative w-full h-full">
                  {projects.map((proj, idx) => (
                    <motion.div
                      key={proj.id}
                      className="absolute inset-0 w-full h-full"
                      animate={{
                        opacity: hoveredIdx === idx ? 1 : 0,
                        scale: hoveredIdx === idx ? 1 : 0.95,
                      }}
                      transition={{
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                    >
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-full h-full object-cover object-top grayscale opacity-90 brightness-[0.85]"
                      />
                      {/* Decorative border/corners inside floating card */}
                      <div className="absolute inset-4 border border-white/10 rounded-lg pointer-events-none" />
                      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                        <span className="font-mono text-[9px] tracking-widest text-white/50">{proj.num} // PREVIEW</span>
                        <Sparkles className="w-3 h-3 text-accent-strong animate-pulse" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
