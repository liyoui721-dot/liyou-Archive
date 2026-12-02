import { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Calendar, Terminal, GraduationCap, Award, Briefcase, ExternalLink, Sparkles } from 'lucide-react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import ProjectImage from './ProjectImage';
import IntroSeam from './IntroSeam';

const portrait = new URL('../assets/images/person-photo.webp', import.meta.url).href;

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'start start'] });
  const reducedMotion = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: reducedMotion ? false as const : { opacity: 0, y: 34, rotateX: -58 },
    whileInView: reducedMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 },
    viewport: { amount: 0.12, margin: '0px 0px -90px 0px' as const },
    style: { transformOrigin: '50% 100%', transformPerspective: 750 },
    transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] as const },
  });
  const [scrollYOffset, setScrollYOffset] = useState(0);
  const targetYRef = useRef(0);
  const currentYRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate scroll progress when section is visible
      if (rect.top < viewportHeight && rect.bottom > 0) {
        const totalRange = rect.height + viewportHeight;
        const scrollProgress = (viewportHeight - rect.top) / totalRange;
        
        // As page scrolls down (progress increases), targetY decreases (photo shifts UP)
        // As page scrolls up (progress decreases), targetY increases (photo shifts DOWN)
        // Amplitude: +/- 32px for a subtle, weighted spatial displacement
        targetYRef.current = (0.5 - scrollProgress) * 64;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    let rafId: number;
    const updateParallax = () => {
      // Heavy inertia lerp (linear interpolation with small factor = high resistance & weight, no spring bounce)
      const diff = targetYRef.current - currentYRef.current;
      if (Math.abs(diff) > 0.02) {
        currentYRef.current += diff * 0.05; // 0.05 gives a heavy, smooth, dampened weight feeling
        setScrollYOffset(currentYRef.current);
      } else if (currentYRef.current !== targetYRef.current) {
        currentYRef.current = targetYRef.current;
        setScrollYOffset(targetYRef.current);
      }
      rafId = requestAnimationFrame(updateParallax);
    };
    rafId = requestAnimationFrame(updateParallax);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const experiences: {
    company: string;
    role: string;
    dept: string;
    period: string;
    bullets: React.ReactNode[];
    tags: string[];
  }[] = [
    {
      company: '上海哔哩哔哩科技有限公司 (bilibili)',
      role: 'AI 视觉设计实习生',
      dept: '花生 AI 项目组',
      period: '2026.06 - 至今',
      bullets: [
        <>
          负责花生AI高级MG动画模板的多线路生产与<strong className="font-bold text-white">prompt源头调优</strong>，figma motion插件与<strong className="font-bold text-white">Claude HTML代码</strong>生成双轨并行，累计产出<strong className="font-bold text-white">400+</strong>交付级模板；在实践中<strong className="font-bold text-white">理解大模型</strong>在HTML/CSS动画领域的生成<strong className="font-bold text-white">能力边界</strong>，并将高频调优<strong className="font-bold text-white">经验沉淀</strong>为<strong className="font-bold text-white">Skill</strong>，<strong className="font-bold text-white">提效约70%</strong>。
        </>,
        <>
          <strong className="font-bold text-white">体验设计</strong>：基于音色差异化收费的商业目标，主导音色界面改版，通过调整交互与视觉设计，强化用户对音色价值的感知，为付费体系奠定体验基础。
        </>,
        <>
          <strong className="font-bold text-white">交互优化</strong>：参与运营活动页面的交互方案设计，梳理用户流程并优化入口位置；对AI生成的运营页面进行视觉校准，提升品牌感与可用性。
        </>,
      ],
      tags: ['Claude AI', 'HTML5 动效', 'MG 动画', 'Prompt 调优', '体验设计', 'UI设计']
    },
    {
      company: '上海二三四五网络科技有限公司 (2345)',
      role: 'UI 设计实习生',
      dept: '移动王牌产品部',
      period: '2026.03 - 2026.05',
      bullets: [
        <>
          <strong className="font-bold text-white">0-1 新品孵化</strong>：负责AI Mart视觉改版升级，重构品牌视觉体系，优化创作入口与会员转化路径，建立标签体系与可复用组件库，提升首次创作率与会员转化。
        </>,
        <>
          <strong className="font-bold text-white">多业务线 UI 迭代与体验优化</strong>：王牌智剪及旗下 7条天气业务线，看图王CAD的周期性UI功能及视觉刷新。
        </>,
      ],
      tags: ['Figma', 'UI/UX 规范', '0-1 产品孵化', 'CAD 界面重构', 'Icon 设计']
    }
  ];

  const awards = [
    { name: '第十六届中国好创意设计大赛', rank: '国赛一等奖', level: 'National 1st' },
    { name: '蓝桥杯视觉艺术设计大赛', rank: '国赛二等奖', level: 'National 2nd' },
    { name: '第九届米兰设计周暨中国高校设计学科师生优秀作品展', rank: '国赛二等奖', level: 'National 2nd' },
    { name: '第六届东方创意之星设计大赛', rank: '国赛银奖', level: 'Silver Award' },
    { name: '2025 日本概念艺术设计奖 (Japan Concept Art Design)', rank: '专业组银奖', level: 'Global Silver' },
    { name: '第五届 ICDA 国际当代青年美术设计大赛', rank: '国赛铜奖', level: 'Copper Award' },
    { name: '全国大学生数字媒体科技作品及创意竞赛', rank: '国赛三等奖', level: 'National 3rd' },
    { name: '第七届香港当代艺术设计奖', rank: '铜奖', level: 'HK Copper' }
  ];

  const education = {
    school: '郑州轻工业大学 (ZZULI)',
    major: '视觉传达设计 (Visual Communication Design)',
    degree: '本科 / 2027届在读',
    highlights: '主修版式设计、品牌形象、数字媒体交互、UI设计等课程。多次获得一等奖学金、三好学生，精通设计算法与网页代码的跨界融合。'
  };

  return (
    <section ref={sectionRef} id="experience" className="intro-experience py-24 border-b border-white/10">
      <IntroSeam progress={scrollYProgress} />
      {/* Dynamic ambient lights */}
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-violet-500/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1700px] mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-16 border-b border-white/10 mb-16">
          <div className="lg:col-span-8">
            <motion.div {...reveal()} className="flex items-center space-x-2 text-accent font-mono text-xs tracking-widest uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
              <span>01 // RESUME & PROFILE</span>
            </motion.div>
            <motion.h2 {...reveal(0.09)} className="font-display font-black text-4xl md:text-7xl text-white tracking-tighter uppercase leading-none">
              WORK & HONOR
            </motion.h2>
          </div>
          <div className="lg:col-span-4 lg:pt-8">
            <motion.p {...reveal(0.18)} className="font-sans text-[13.7px] text-zinc-400 uppercase tracking-widest leading-relaxed">
              专注于前沿 HTML 动效模版、UI 体验重构、品牌情绪系统的跨界创作者。将极致的设计美学注入代码逻辑。
            </motion.p>
          </div>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          
          {/* Column 1: Profile & Photo Stack (5 cols) */}
          <div className="lg:col-span-5 space-y-12">
            
            {/* 3:4 Portrait with HUD Overlay */}
            <div className="relative overflow-hidden rounded-2xl border-0 bg-zinc-950/40 aspect-[3/4] w-full">
              <div 
                className="w-full h-full relative"
                style={{
                  transform: `translateY(${scrollYOffset}px) scale(1.08)`,
                  willChange: 'transform'
                }}
              >
                <ProjectImage
                  source={portrait}
                  alt="ZHANG YIWEN"
                />
              </div>
              
              {/* Vignette & Bottom shadow overlays for readable text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent pointer-events-none" />
              
              {/* Top HUD Metadata overlay */}
              <div className="absolute top-4 left-4 font-mono text-[9px] text-zinc-400 bg-black/60 backdrop-blur px-2.5 py-1 rounded border border-white/5 uppercase tracking-wider">
                PORTRAIT // SPEC_3_4
              </div>
              <div className="absolute top-4 right-4 font-mono text-[9px] text-accent bg-accent/10 backdrop-blur px-2.5 py-1 rounded border border-accent/20 uppercase tracking-wider animate-pulse">
                LIVE_FEED
              </div>

              {/* Bottom Overlaid Information */}
              <div className="absolute bottom-5 left-5 right-5 space-y-4">
                {/* Header: Name and Role */}
                <motion.div {...reveal(0.08)}>
                  <div className="flex items-center space-x-1.5 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    <p className="text-[10px] font-mono text-accent tracking-widest uppercase">DESIGNER / CODER</p>
                  </div>
                  <h3 className="text-2xl font-black text-white tracking-tight font-sans">张译文 Yiwen Zhang</h3>
                </motion.div>

                {/* Overlaid Contact Info (Matching the ID Badge style, beautifully integrated on image) */}
                <motion.div {...reveal(0.16)} className="pt-3 border-t border-white/10 grid grid-cols-2 gap-3 text-[11px] font-mono text-zinc-300">
                  <div>
                    <span className="text-zinc-500 block text-[9px] uppercase tracking-wider mb-0.5">PHONE</span>
                    <span className="text-white/95">13613710373</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[9px] uppercase tracking-wider mb-0.5">EMAIL</span>
                    <span className="text-white/95">1092180748@qq.com</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[9px] uppercase tracking-wider mb-0.5">WECHAT</span>
                    <span className="text-white/95">_70pupu</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[9px] uppercase tracking-wider mb-0.5">LOCATION</span>
                    <span className="text-accent-light">上海 / 杨浦 / 郑州</span>
                  </div>
                </motion.div>

                <div className="pt-2 border-t border-white/5 flex justify-between font-mono text-[9px] text-zinc-500">
                  <span>FIGMA & CLAUDE</span>
                  <span>STATUS: ACTIVE_100%</span>
                </div>
              </div>
            </div>

            {/* Education Board */}
            <motion.div {...reveal()} className="space-y-6">
              <div className="flex items-center space-x-3 text-white border-b border-white/5 pb-3">
                <GraduationCap className="w-5 h-5 text-accent" />
                <h4 className="font-display font-bold text-lg tracking-tight uppercase">教育背景</h4>
              </div>
              <div className="p-6 border border-white/5 rounded-2xl bg-zinc-900/[0.05] space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h5 className="font-sans font-bold text-sm text-white">{education.school}</h5>
                    <p className="font-sans text-xs text-zinc-400 mt-1">{education.major}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-white/5 font-mono text-[9px] text-zinc-500 whitespace-nowrap">
                    {education.degree}
                  </span>
                </div>
                <p className="font-sans text-[13.7px] text-zinc-400 leading-relaxed pt-2 border-t border-white/5">
                  {education.highlights}
                </p>
              </div>
            </motion.div>

            {/* Quick Skills Tags */}
            <motion.div {...reveal(0.08)} className="space-y-4">
              <div className="flex items-center space-x-3 text-white border-b border-white/5 pb-3">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="font-display font-bold text-xs uppercase tracking-wider">CREATIVE TOOLKIT</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Figma', 'Sketch', 'PS', 'Illustrator', 'Claude Code', 'AE', 'Codex', 'Stitch', '即梦AI', 'lovart'].map((sk) => (
                  <span
                    key={sk}
                    className="px-3 py-1.5 rounded-md bg-white/5 border border-white/5 font-mono text-[10px] text-zinc-400 hover:text-white hover:border-accent/30 transition-all cursor-default"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Column 2: Professional Experience & National Awards (7 cols) */}
          <div className="lg:col-span-7 space-y-16">
            
            {/* Work Experiences */}
            <div className="space-y-8">
              <motion.div {...reveal()} className="flex items-center space-x-3 text-white border-b border-white/5 pb-3">
                <Briefcase className="w-5 h-5 text-accent" />
                <h4 className="font-display font-bold text-lg tracking-tight uppercase">工作经历</h4>
              </motion.div>

              <div className="space-y-10">
                {experiences.map((exp, idx) => (
                  <div key={exp.company} className="relative pl-6 md:pl-8 border-l border-white/10 group">
                    {/* Bullet pointer */}
                    <motion.div {...reveal()} className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-zinc-800 border border-zinc-700 group-hover:bg-accent group-hover:border-accent transition-colors duration-300" />
                    
                    <div className="space-y-4">
                      {/* Company Name & Period */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <motion.h5 {...reveal(0.08 + idx * 0.04)} className="font-sans font-bold text-[18px] md:text-[19px] text-white group-hover:text-accent group-hover:translate-x-1.5 hover:scale-[1.03] origin-left transition-all duration-300 inline-block cursor-pointer">
                            {exp.company}
                          </motion.h5>
                          <motion.p {...reveal(0.19 + idx * 0.04)} className="font-mono text-xs text-accent-light mt-1">
                            {exp.role} <span className="text-zinc-600">|</span> <span className="text-zinc-500 font-sans">{exp.dept}</span>
                          </motion.p>
                        </div>
                        <motion.span {...reveal(0.19 + idx * 0.04)} className="font-mono text-[10px] text-zinc-500 tracking-wider">
                          {exp.period}
                        </motion.span>
                      </div>

                      {/* Bullet paragraphs */}
                      <ul className="space-y-2.5 text-[13.7px] text-zinc-300 leading-relaxed font-sans">
                        {exp.bullets.map((b, bIdx) => (
                          <motion.li {...reveal(0.26 + bIdx * 0.075)} key={bIdx} className="list-disc pl-1 ml-3 marker:text-accent/70">
                            {b}
                          </motion.li>
                        ))}
                      </ul>

                      {/* Tags */}
                      <motion.div {...reveal(0.26 + exp.bullets.length * 0.075)} className="flex flex-wrap gap-1.5 pt-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full bg-accent/5 border border-accent/10 font-mono text-[9px] text-accent-light uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* National Awards Board */}
            <div className="space-y-6">
              <motion.div {...reveal()} className="flex items-center space-x-3 text-white border-b border-white/5 pb-3">
                <Award className="w-5 h-5 text-accent" />
                <h4 className="font-display font-bold text-lg tracking-tight uppercase">荣誉奖项</h4>
              </motion.div>

              {/* Table-like list of awards */}
              <div className="border border-white/10 rounded-2xl overflow-hidden bg-zinc-950/20 divide-y divide-white/5">
                {awards.map((aw, idx) => (
                  <motion.div
                    {...reveal(0.05 + idx * 0.045)}
                    key={idx}
                    className="p-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors group/aw"
                  >
                    <div className="flex items-center space-x-4">
                      <span className="font-mono text-zinc-700 text-xs group-hover/aw:text-accent transition-colors">
                        {(idx + 1).toString().padStart(2, '0')}
                      </span>
                      <span className="font-sans font-medium text-xs text-zinc-300 group-hover/aw:text-white transition-colors">
                        {aw.name}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-right">
                      <span className="font-sans text-xs font-bold text-accent">
                        {aw.rank}
                      </span>
                      <span className="hidden sm:inline-block font-mono text-[9px] text-zinc-600 bg-white/5 px-2 py-0.5 rounded uppercase">
                        {aw.level}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Infinite Project Experience Scrolling Marquee */}
      <div className="w-full overflow-hidden mt-24 border-t border-b border-white/5 py-6 bg-zinc-950/25 flex flex-col gap-4 select-none relative z-10">
        
        {/* Row 1: Forward scrolling */}
        <div className="flex overflow-hidden">
          <div className="animate-marquee flex whitespace-nowrap gap-8 py-2">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 text-5xl md:text-8xl lg:text-[115px] font-display font-black tracking-tighter uppercase">
                <span className="text-white">PROJECT EXPERIENCE</span>
                <span className="text-outline-white">PROJECT EXPERIENCE</span>
                <span className="text-accent font-sans text-3xl md:text-5xl">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Reverse scrolling */}
        <div className="flex overflow-hidden border-t border-white/5 pt-4">
          <div className="animate-marquee-reverse flex whitespace-nowrap gap-8 py-2">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 text-5xl md:text-8xl lg:text-[115px] font-display font-black tracking-tighter uppercase">
                <span className="text-outline-white">PROJECT EXPERIENCE</span>
                <span className="text-white/30">PROJECT EXPERIENCE</span>
                <span className="text-accent/50 font-sans text-3xl md:text-5xl">★</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
