import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight, Sparkles, Compass } from 'lucide-react';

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
      title: '哔哩哔哩 Peanut AI 视觉重构',
      category: 'AI 视觉设计 & 动效开发',
      role: 'PROMPT ENGINEER & DESIGNER',
      tech: ['Claude AI', 'HTML5 Canvas', 'GSAP', 'SVG'],
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'prev-2',
      num: '02',
      title: '二三五 AI Mart 智能终端',
      category: '0-1 品牌规范 & 全链路 UI',
      role: 'LEAD PRODUCT DESIGNER',
      tech: ['Figma UI', 'C4D', 'Component Specs'],
      image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'prev-3',
      num: '03',
      title: 'KAPU 卡噗鸭品牌运动系统',
      category: 'IP 形象设计 & 微交互细节',
      role: 'CHARACTER ILLUSTRATOR',
      tech: ['Mascot Styling', 'Micro-Interactions', 'UX Audit'],
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'prev-4',
      num: '04',
      title: 'Creative Shader 数字实验室',
      category: '流动艺术算法 & Canvas 渲染',
      role: 'FRONTEND DESIGNER',
      tech: ['WebGL Shaders', 'Creative Coding', 'React 3D'],
      image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=600&q=80',
    }
  ];

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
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
    <section id="project-preview" className="py-24 bg-[#050508] relative border-b border-white/10 overflow-hidden">
      {/* Dynamic atmospheric background glow */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-orange-500/[0.015] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-10 left-10 w-[400px] h-[400px] bg-indigo-500/[0.01] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1700px] mx-auto px-6 md:px-12">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Sticky Section Title / Legend */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-orange-500 font-mono text-xs tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
                <span>02 // PORTFOLIO PREVIEW LAB</span>
              </div>
              <h2 className="font-display font-black text-4xl md:text-5xl text-white tracking-tighter uppercase leading-none">
                CREATIVE<br />
                EXPERIMENTS
              </h2>
            </div>

            <p className="font-sans text-xs md:text-sm text-zinc-500 leading-relaxed max-w-sm">
              交互概念体验实验室（无页面跳转，仅供动效与视觉概念预览）。将极致的视觉设计深度融入前端运行逻辑。
            </p>

            {/* Instruction Badge */}
            {!isTouch && (
              <div className="inline-flex items-center space-x-3 px-4 py-2.5 rounded-full border border-white/5 bg-white/[0.01] text-zinc-400 font-mono text-[10px] tracking-wider uppercase select-none">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                  className="flex items-center justify-center"
                >
                  <Compass className="w-3.5 h-3.5 text-orange-500" />
                </motion.div>
                <span>在右侧列表滑动触发浮空图像卡</span>
              </div>
            )}
          </div>

          {/* Right Column: Interactive List Container */}
          <div 
            className="lg:col-span-8 relative"
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* 4 Projects Rows */}
            <div className="border-t border-white/10 divide-y divide-white/10" data-cursor="none">
              {projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="group relative py-8 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-none select-none transition-colors duration-300"
                  onMouseEnter={() => setHoveredIdx(idx)}
                >
                  {/* Left block of the row: Num + Title */}
                  <div className="flex items-start md:items-center gap-6 md:gap-10">
                    <span className="font-mono text-sm md:text-base text-zinc-600 group-hover:text-orange-500 transition-colors duration-300">
                      {proj.num}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-sans font-black text-lg md:text-2xl text-zinc-400 group-hover:text-white transition-colors duration-300 leading-none">
                        {proj.title}
                      </h3>
                      <p className="font-sans text-xs text-zinc-500 group-hover:text-zinc-400 transition-colors duration-300">
                        {proj.category}
                      </p>
                    </div>
                  </div>

                  {/* Right block of the row: Role + Icon */}
                  <div className="flex items-center justify-between md:justify-end gap-10 md:text-right">
                    <div className="space-y-1 md:text-right">
                      <span className="block font-mono text-[9px] tracking-widest text-zinc-600 group-hover:text-orange-500/80 transition-colors duration-300">
                        {proj.role}
                      </span>
                      <div className="flex gap-1.5 md:justify-end mt-1">
                        {proj.tech.slice(0, 2).map((t, tIdx) => (
                          <span 
                            key={tIdx} 
                            className="font-mono text-[9px] text-zinc-500 group-hover:text-zinc-300 bg-white/[0.02] border border-white/5 px-2 py-0.5 rounded transition-colors"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-zinc-600 group-hover:text-white group-hover:border-orange-500/50 group-hover:rotate-45 transition-all duration-300">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Absolute subtle background hover reveal */}
                  <div className="absolute inset-0 bg-white/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 pointer-events-none" />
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
                        className="w-full h-full object-cover grayscale opacity-90 brightness-[0.85]"
                      />
                      {/* Decorative border/corners inside floating card */}
                      <div className="absolute inset-4 border border-white/10 rounded-lg pointer-events-none" />
                      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                        <span className="font-mono text-[9px] tracking-widest text-white/50">{proj.num} // PREVIEW</span>
                        <Sparkles className="w-3 h-3 text-orange-500 animate-pulse" />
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
