import { useState } from 'react';
import { Play, Disc, Activity, Sparkles, LayoutGrid, Layers, Code, ArrowUpRight, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LabTemplate } from '../types';

interface ExtendedLabTemplate extends LabTemplate {
  filename: string;
  posterImage: string;
  techStack: string[];
  mathFormula: string;
  bestPrompt: string;
  visualDefectFixed: string;
}

export default function CreativeMotionLab() {
  const templates: ExtendedLabTemplate[] = [
    {
      id: 'tmpl-1',
      title: '全息黑胶声景播放器',
      subtitle: 'ANALOG DECK SCENIC PLAYER',
      description: '将拟物化黑胶唱片与实时动态声景谱分析（Canvas Frequency Bin Data）深度融合。鼠标滑过时，唱针实现 22 度黄金拟真轨迹贴合，黑胶转盘作物理阻尼（Inertial Friction）旋转，并伴随全息粒子光泽流动，将听觉波形以 120fps 液态光环形态反馈呈递。',
      templateType: 'vinyl',
      accentColor: '#f97316',
      filename: 'motion_062.html',
      posterImage: 'https://images.unsplash.com/photo-1539628390154-e600f7946585?auto=format&fit=crop&w=600&q=80',
      techStack: ['Web Audio API', 'Canvas 2D', 'GSAP Timeline', 'Polar Coordinate Mapping'],
      mathFormula: 'Angular Velocity: ω(t) = ω_0 * e^(-k*t) + Sinusoidal Noise(0.1t)',
      bestPrompt: 'Create an interactive SVG analog vinyl player. On mouse hover, rotate the record with physical damping using GSAP, translate the stylus arm smoothly onto the outer groove, and draw an ambient concentric particle visualizer that syncs frequency pulses with mouse move distance.',
      visualDefectFixed: '解决了传统 SVG 离轴旋转时的抖动与形变偏差，通过精确计算旋转中心参考原点，并对转速施加二次阻尼衰减公式。'
    },
    {
      id: 'tmpl-2',
      title: '全息交互故障界面',
      subtitle: 'CYBER DIAGNOSTIC DIAGRAM',
      description: '未来科技风格的虚拟操作舱。外层雷达波纹向外高速扩散，内层字符通过故障打字机（Glitch Typewriter）算法，在检测到用户交互时瞬间打碎字符并在微秒内进行随机排列纠错。界面伴随极具品质感的摩斯电码脉冲与微秒级电子网格噪波。',
      templateType: 'hologram',
      accentColor: '#10b981',
      filename: 'motion_063.html',
      posterImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
      techStack: ['Matrix Glitch Engine', 'CSS Var Overdrive', 'SVG Grid Matrix', 'Framer Motion'],
      mathFormula: 'Glitch Probability: P(x) = Step(0.92, Noise(x * 12.3)) * GlitchIntensity',
      bestPrompt: 'Design a highly stylized sci-fi diagnostic hud screen with glowing circular grids, micro telemetry panels, and real-time cursor-tracking scanlines. Implement an asynchronous text scramble function that decrypts random matrix codes into readable designer parameters upon hover.',
      visualDefectFixed: '针对 AI 生成复杂网格排版容易重叠溢出的缺陷，建立弹性绝对网格容器边界，并采用流式 CSS Grid 自适应布局规范，避免容器溢出。'
    },
    {
      id: 'tmpl-3',
      title: '液态水银流体特效',
      subtitle: 'LIQUID MERCURY INJECTION',
      description: '运用 WebGL/Canvas 独有的色彩合并（Threshold & Contrast Channels）特性，实现类似流体水银的重力聚散融合质感。粒子在游离力场作用下自发吸引，但在鼠标滑动轨迹上受到极大斥力，形成极其自然、反光的重金属流体交织视觉效果。',
      templateType: 'fluid',
      accentColor: '#f59e0b',
      filename: 'motion_013.html',
      posterImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
      techStack: ['Canvas Metal Shader', 'Verlet Integration', 'Color Contrast Filter', 'Repulsion Fields'],
      mathFormula: 'Repulsion: F_rep = -G * (m_1 * m_2) / (r^2 + ε^2) * e^(-r/R_0)',
      bestPrompt: 'Implement a gorgeous dark liquid mercury interactive background on an HTML canvas. Render floating blurred metallic particles, and apply a CSS high contrast/brightness filter overlay on the parent container to merge individual spheres into an organic fluid state.',
      visualDefectFixed: '修复了单核 Canvas 在多粒子碰撞计算时的性能卡顿。使用 Verlet 积分代替常规欧拉公式，并将渲染环缩减至 O(N) 阶。'
    },
    {
      id: 'tmpl-4',
      title: '动力学弹性字网格',
      subtitle: 'KINETIC SPRING TYPOGRAPHY',
      description: '将现代瑞士排版版式与胡克定律弹簧振子模型（Spring Physics System）完美扣合。当鼠标划过网格时，字形块以交互原点为中心向四周倾斜并释放周期性弹性震颤幅。配合高阶变色渐变，传递极度舒适、Q弹的高品质微交互体验。',
      templateType: 'grid',
      accentColor: '#ec4899',
      filename: 'motion_060.html',
      posterImage: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80',
      techStack: ['Spring Physics Core', 'CSS Transform Matrix', 'Web Animations API', 'Flex Wrap Grid'],
      mathFormula: 'Acceleration: a = -(k/m) * x - c * v (Hooke\'s Law with Friction Damping)',
      bestPrompt: 'Write an interactive text typography layout grid using vanilla JS and Tailwind. Divide letters into individual square cards. Add physical spring drag physics to each block, making them stretch, warp, and bounce back as the cursor glides over them rapidly.',
      visualDefectFixed: '攻克了传统文字缩放容易造成的排版塌陷。将字宽与字重锁定为变量，依托 transform3d 硬件加速执行拉伸形变，不引发重排。'
    },
    {
      id: 'tmpl-5',
      title: '深空星曜毛玻璃层叠',
      subtitle: 'COSMIC GLASS REFRACTION',
      description: '多层偏光毛玻璃卡片（Specular Frosted Glass）视差堆叠。极深星空暗光背景随鼠标 3D 极坐标作反向视差偏移，三层折射卡片在 Z 轴深度上解构，以精准的透视夹角展现动态散射、边缘光晕（Edge Highlight）和模糊折射物理学反馈。',
      templateType: 'glass',
      accentColor: '#8b5cf6',
      filename: 'motion_015.html',
      posterImage: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=600&q=80',
      techStack: ['3D Parallax Matrix', 'CSS Backdrop Filter', 'Specular Highlights', 'Z-Index Stack'],
      mathFormula: 'Rotation: Rot_x = (y_cursor - center_y) * MaxAngle, Rot_y = -(x_cursor - center_x) * MaxAngle',
      bestPrompt: 'Develop a premium multi-layered glassmorphism card stack showing a 3D parallax effect on desktop. Use absolute stacking, custom backdrop-blur values, soft white borders, and shift each layer\'s translation on Z-axis according to mouse position.',
      visualDefectFixed: '打破了 AI 无法自然过渡 CSS backdrop-filter 的界限。结合 will-change 锁定图层纹理，使高性能移动端 3D 模糊折射不发热。'
    }
  ];

  const [activeId, setActiveId] = useState<string>('tmpl-1');

  return (
    <section id="lab" className="py-24 bg-[#050508] relative border-b border-white/10 overflow-hidden">
      {/* Background visual asset */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/[0.01] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[1700px] mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-16 border-b border-white/10 mb-16">
          <div className="lg:col-span-8">
            <div className="flex items-center space-x-2 text-orange-500 font-mono text-xs tracking-widest uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
              <span>03 // CREATIVE KINETIC PLAYGROUND</span>
            </div>
            <h2 className="font-display font-black text-4xl md:text-7xl text-white tracking-tighter uppercase leading-none">
              MOTION LAB
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pt-8">
            <p className="font-sans text-xs text-zinc-500 uppercase tracking-widest leading-relaxed">
              这里是易文在哔哩哔哩担任实习生期间的核心产出。鼠标悬停在下方条形胶囊上，长条将自动展开呈 16:9 视口播放实时 HTML 动效内容，并拆解 Prompt 工程配方。
            </p>
          </div>
        </div>

        {/* Vertical/Horizontal Accordion Deck (Image 3 & 4) */}
        <div className="flex flex-col md:flex-row gap-3 md:gap-4 items-stretch justify-between w-full min-h-[580px] overflow-hidden rounded-3xl bg-zinc-950/40 border border-white/10 p-3 relative">
          
          {templates.map((tmpl, idx) => {
            const isActive = activeId === tmpl.id;
            
            return (
              <motion.div
                key={tmpl.id}
                onMouseEnter={() => setActiveId(tmpl.id)}
                className="relative rounded-2xl overflow-hidden cursor-pointer flex flex-col transition-all duration-500 ease-out border border-white/5"
                animate={{
                  // Desktop expansion vs Mobile expansion
                  flexGrow: isActive ? 12 : 1,
                  backgroundColor: isActive ? 'rgba(9, 9, 14, 0.9)' : 'rgba(5, 5, 8, 0.4)',
                  borderColor: isActive ? `${tmpl.accentColor}25` : 'rgba(255, 255, 255, 0.05)'
                }}
                transition={{
                  type: 'spring',
                  stiffness: 160,
                  damping: 24,
                  mass: 0.8
                }}
                style={{
                  minWidth: isActive ? 'auto' : '65px'
                }}
              >
                {/* Background poster image for collapsed state */}
                {!isActive && (
                  <div className="absolute inset-0 z-0">
                    <img
                      src={tmpl.posterImage}
                      alt={tmpl.title}
                      className="w-full h-full object-cover opacity-15 grayscale contrast-125"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
                  </div>
                )}

                {/* Left glow line inside strip */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-[2px] transition-all duration-300"
                  style={{
                    backgroundColor: tmpl.accentColor,
                    boxShadow: isActive ? `0 0 15px ${tmpl.accentColor}` : 'none',
                    opacity: isActive ? 1 : 0.3
                  }}
                />

                {/* ----------------- COLLAPSED STATE DESIGN (Image 3) ----------------- */}
                <AnimatePresence>
                  {!isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col justify-between py-8 px-4 items-center z-10 pointer-events-none"
                    >
                      {/* Vertical Index Number */}
                      <span className="font-mono text-zinc-600 font-bold text-lg tracking-tight">
                        {(idx + 1).toString().padStart(2, '0')}
                      </span>

                      {/* Rotated Vertical Title */}
                      <div className="whitespace-nowrap select-none rotate-180" style={{ writingMode: 'vertical-rl' }}>
                        <span className="font-display font-black text-xs text-zinc-300 tracking-widest uppercase">
                          {tmpl.title}
                        </span>
                        <span className="font-mono text-[8px] text-zinc-600 tracking-widest uppercase ml-1.5 inline-block">
                          {tmpl.subtitle.split(' ')[0]}
                        </span>
                      </div>

                      {/* Accent Color Dot Indicator */}
                      <div
                        className="w-2 h-2 rounded-full shadow-lg"
                        style={{
                          backgroundColor: tmpl.accentColor,
                          boxShadow: `0 0 8px ${tmpl.accentColor}`
                        }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ----------------- EXPANDED STATE DESIGN (Image 4) ----------------- */}
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                    className="w-full h-full p-6 md:p-8 flex flex-col xl:flex-row gap-6 md:gap-8 items-stretch z-10 relative overflow-y-auto xl:overflow-hidden"
                  >
                    
                    {/* Widescreen 16:9 Live Preview Window */}
                    <div className="flex-1 xl:max-w-[55%] aspect-[16/10] sm:aspect-[16/9] rounded-xl border border-white/10 bg-[#030305] overflow-hidden relative shadow-2xl group/iframe">
                      
                      {/* Top HUD bar of the viewport */}
                      <div className="absolute top-3 left-3 right-3 z-10 px-3 py-2 rounded-lg border border-white/5 bg-black/80 backdrop-blur-md flex items-center justify-between pointer-events-none transition-opacity duration-300 group-hover/iframe:opacity-10">
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                          <span className="font-mono text-[8px] text-zinc-400 uppercase tracking-widest">
                            CLAUDE ENGINE CORE: {tmpl.filename}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1 font-mono text-[8px] text-orange-500">
                          <span>LIVE_INTERACTIVE</span>
                        </div>
                      </div>

                      {/* Render real iframe running the HTML motion code */}
                      <iframe
                        src={`/motion/${tmpl.filename}`}
                        className="w-full h-full border-0 rounded-xl bg-[#030305]"
                        title={`canvas-motion-lab-${tmpl.id}`}
                        loading="eager"
                        allow="accelerometer; autoplay; encrypted-media; gyroscope"
                      />

                    </div>

                    {/* Designer Specs Panel (The Prompt Recipe & Anti-Defect) */}
                    <div className="flex-1 flex flex-col justify-between space-y-6 xl:overflow-y-auto">
                      
                      {/* Header Title block */}
                      <div className="space-y-2 border-b border-white/5 pb-4">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-zinc-500 text-xs font-black">
                            CASE_0{(idx + 1).toString()}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: tmpl.accentColor }} />
                          <span className="font-mono text-[9px] text-zinc-400 tracking-wider uppercase">
                            BILIBILI AI MG TEMPLATE SPEC
                          </span>
                        </div>
                        <h4 className="font-display font-black text-xl md:text-2xl text-white tracking-tight leading-tight">
                          {tmpl.title}
                        </h4>
                        <p className="font-mono text-[10px] text-zinc-500 tracking-wider uppercase">
                          {tmpl.subtitle}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                        {tmpl.description}
                      </p>

                      {/* Prompt Blueprint Recipe Box */}
                      <div className="p-4 border border-white/5 rounded-xl bg-black/40 space-y-2 relative group/prompt">
                        <div className="flex items-center justify-between text-[9px] font-mono text-orange-400">
                          <div className="flex items-center space-x-1.5">
                            <Code className="w-3.5 h-3.5" />
                            <span>CLAUDE PROMPT (调优提示词规范)</span>
                          </div>
                          <span className="text-zinc-600 group-hover/prompt:text-orange-400 transition-colors uppercase">PROMPT_TOKENS_OK</span>
                        </div>
                        <p className="font-mono text-[10px] text-zinc-400 leading-relaxed line-clamp-3 group-hover/prompt:line-clamp-none transition-all duration-300">
                          "{tmpl.bestPrompt}"
                        </p>
                      </div>

                      {/* Mathematical / Physics System & AI defect fix */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        
                        {/* Math model */}
                        <div className="p-3 border border-white/5 rounded-lg bg-white/[0.01] space-y-1">
                          <div className="flex items-center space-x-1.5 font-mono text-[8px] text-zinc-500 uppercase">
                            <Cpu className="w-3 h-3 text-zinc-600" />
                            <span>动力阻尼数学模型</span>
                          </div>
                          <span className="block font-mono text-[9px] text-zinc-300 overflow-x-auto truncate">
                            {tmpl.mathFormula}
                          </span>
                        </div>

                        {/* Defect fixed */}
                        <div className="p-3 border border-white/5 rounded-lg bg-white/[0.01] space-y-1">
                          <div className="flex items-center space-x-1.5 font-mono text-[8px] text-orange-400 uppercase">
                            <Layers className="w-3 h-3" />
                            <span>AI 视觉缺陷校正机制</span>
                          </div>
                          <span className="block font-sans text-[10px] text-zinc-400 leading-normal">
                            {tmpl.visualDefectFixed}
                          </span>
                        </div>

                      </div>

                      {/* Bottom Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                        {tmpl.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/5 font-mono text-[9px] text-zinc-400 uppercase"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                    </div>

                  </motion.div>
                )}

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
