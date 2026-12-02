import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle, Eye } from 'lucide-react';
import InteractiveImageLightbox from './InteractiveImageLightbox';

interface ProductBackgroundProps {
  projectId: string;
}

interface QuestionItem {
  num: string;
  question: string;
  answer: string;
  image: string;
  tag: string;
}

export default function ProductBackground({ projectId }: ProductBackgroundProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null); // Default closed as requested
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isInitialHoverEntry, setIsInitialHoverEntry] = useState<boolean>(true);
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string } | null>(null);
  
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (expandedIndex !== null) {
      const targetEl = itemRefs.current[expandedIndex];
      if (targetEl) {
        const timer = setTimeout(() => {
          const rect = targetEl.getBoundingClientRect();
          const targetY = window.scrollY + rect.top - 120; // Comfortable scroll padding
          window.scrollTo({
            top: targetY,
            behavior: 'smooth'
          });
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [expandedIndex]);

  useEffect(() => {
    if (hoveredIndex !== null && isInitialHoverEntry) {
      const timer = setTimeout(() => {
        setIsInitialHoverEntry(false);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [hoveredIndex, isInitialHoverEntry]);

  const handleHoverItem = (idx: number) => {
    if (hoveredIndex === null) {
      setIsInitialHoverEntry(true);
    } else if (hoveredIndex !== idx) {
      setIsInitialHoverEntry(false);
    }
    setHoveredIndex(idx);
  };

  // Content for AI Mart (proj-2)
  const proj2Questions: QuestionItem[] = [
    {
      num: '01',
      question: '项目背景 // Project Background',
      answer: '主导 0-1 全新 AI 创新应用「AI Mart App」的品牌视觉概念设计与系统化界面设计。针对极客圈层用户，建立全套具备硬核辨识度的‘超拟光电卡牌’（Hyper-Lightweight Cards）品牌符号与原子级组件库，打破同质化界面局限，实现极具硬核高阶质感的全链路 UI/UX 设计规范与极客科技感染力。',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/aimart-ai-1.jpg',
      tag: 'PROJECT_BACKGROUND'
    }
  ];

  // Content for Xiaoka Health (proj-3)
  const proj3Questions: QuestionItem[] = [
    {
      num: '01',
      question: '用户反馈问题汇总 // User Feedback Summary',
      answer: '经深度访谈 50 位长期减脂打卡用户，得知 68% 用户由于传统热量软件中冰冷枯燥的数据输入，在 7 天内即产生抗拒心理与打卡中断；45% 的付费会员反馈当前‘付费详情页’结构极为混乱，优惠对比度低，难以做出购买决策。用户对打卡陪伴、轻松无压力的趣味情感交互有着极高期待。',
      image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1600&q=80',
      tag: 'HEALTH_FEEDBACK_DATA'
    },
    {
      num: '02',
      question: '业务目标 // Business Objectives',
      answer: '0-1 孵化品牌形象 IP ‘卡噗 KAPU’ 鸭，重构‘小卡健康’全生命周期打卡与成就系统，大幅度提高次周日均打卡留存（目标提升 42%）；同时精细化改造会员变现核心漏斗与付费墙对比层次，将整体会员跳转转化率拉升 38% 以上，彻底突破产品的长期留存与变现商业瓶颈。',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80',
      tag: 'CONVERSION_FUNNEL_SPECS'
    },
    {
      num: '03',
      question: '设计目标：根据用户痛点得出设计目标 // Design Objectives',
      answer: '针对‘数据打卡枯燥焦虑、付费墙指引混浊、留存率低’等核心痛点，确立三大设计目标：1. 【陪伴式减压插画情感化动效】通过卡噗鸭在多种场景中的手绘打卡动效，稀释每日热量焦虑；2. 【1/2 圆弧高能自适应仪表盘】一键数据随手记，化繁为简；3. 【高清晰对比阶梯式付费墙】突出性价比，降低决策成本。',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1600&q=80',
      tag: 'DESIGN_GOALS_INFOGRAPHICS'
    },
    {
      num: '04',
      question: '竞品分析 // Competitive Analysis',
      answer: '对标薄荷健康、Keep、以及 YAZIO 等主流健康统计产品。竞品多偏重硬核严肃的医疗/运动统计，极易给普通用户带来‘卡路里焦虑罪恶感’。小卡健康通过手绘‘卡噗鸭 IP’插画系统的横向编织，将严肃自我约束转换为可爱温暖的伴随式打卡生活日志，建立不可替代的情感粘性防御壁垒。',
      image: 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=1600&q=80',
      tag: 'COMPETITIVE_NUTRITION_APPS'
    },
    {
      num: '05',
      question: '情绪版 // Moodboard Inspiration',
      answer: '视觉风格主张‘温暖治愈、轻松律动、日常陪伴’。汲取北欧极简插画、夏日海滩冲浪运动、治愈系卡通生活方式的轻快氛围。以大面积温暖圆角、软糯手绘微动效以及呼吸感十足的纯净色调，传达出‘健康不怕慢，噗噗有答案’的温暖生活态度。',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/qingxuban.png',
      tag: 'PASTEL_HEALTH_MOODBOARD'
    },
    {
      num: '06',
      question: '颜色定义 // Color Token Definition',
      answer: '主色：#F97316（暖洋活泼橙，充满活力与卡噗鸭朝气）；辅色：#10B981（天然高纤维嫩草绿，倡导健康、植物膳食与无负担平衡）；卡片底色：#FFFFFF（高级牛奶白，纯净清爽无视觉杂质，高对比度降低阅读障碍）；背景底板：#F8FAFC（柔和防眩光高级灰白，给整体界面注入宽级舒展负空间）。',
      image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=1600&q=80',
      tag: 'HEALTH_BRAND_PALETTES'
    }
  ];

  // Content for Bilibili Peanut AI (proj-1)
  const proj1Questions: QuestionItem[] = [
    {
      num: '01',
      question: '用户反馈与研发痛点汇总 // User Feedback & Engineering Pain Points',
      answer: '针对 AI 视频生成及 H5 动效中，文字排版溢出撕裂、动画缺乏卡点阻尼感、渲染卡顿与 AI 幻觉（Render Artifacts）等痛点，收集并分析 1000+ 视频生成样例，建立高精度视觉缺陷控制矩阵。',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-1.jpg',
      tag: 'AI_BUG_MATRIX_DATA'
    },
    {
      num: '02',
      question: '业务目标 // Business Objectives',
      answer: '构建哔哩哔哩「花生 AI」底层动效模版与提示词（Prompt）约束体系，产出 400+ 套高品质 MG 交互动效模版，使大模型直接生成 HTML/Canvas 动画代码的通过率提升至 98.5% 以上，大幅降低人工修复成本。',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-peanut-fengmian.jpg',
      tag: 'PROMPT_SYSTEM_TARGETS'
    },
    {
      num: '03',
      question: '设计目标：根据痛点得出设计目标 // Design Objectives',
      answer: '围绕‘提升生成稳定性、注入高级物理质感、反哺算法引擎’三大核心，确定目标：1. 【结构化 Prompt 规则约束】将设计原则量化为硬规则代码限制；2. 【GSAP 物理阻尼阻抗算法】赋予 2D/3D 动效重力与弹簧回弹；3. 【缺陷归档白皮书】引导引擎迭代。',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-2.jpg',
      tag: 'KINETIC_DESIGN_PILLARS'
    },
    {
      num: '04',
      question: '竞品与行业标杆分析 // Competitive Analysis',
      answer: '对比 Runway, Pika, Sora 等 AI 视频工具。竞品在文字动效与局部高频微动效上普遍存在机械卡顿或排版撕裂。花生 AI 动效库融合 B 站弹幕文化与极客科技美学，打造高流畅、弹性自然且高度拟真的动画体验。',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-1.jpg',
      tag: 'COMPETITIVE_AI_MOTION'
    }
  ];

  // Content for Xiaoka Operations (proj-4) - mirrors proj-2 (AImart) format
  const proj4Questions: QuestionItem[] = [
    {
      num: '01',
      question: '项目背景 // Project Background',
      answer: '小卡健康APP借势春季健康管理热潮，以IP“小卡鸭”为核心打造“集星环游记”游戏化运营活动，通过每日饮食、运动、轻断食等健康任务获取能量瓶抽取星辰卡牌，集齐可赢运动手表等豪礼，将枯燥的健康管理转化为一场有陪伴感、有惊喜奖励的星际探索之旅，从而提升会员转化、日活与核心功能渗透。',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/yunying-1.jpg',
      tag: 'PROJECT_BACKGROUND'
    }
  ];

  const questions = projectId === 'proj-1'
    ? proj1Questions
    : projectId === 'proj-2'
    ? proj2Questions
    : projectId === 'proj-4'
    ? proj4Questions
    : proj3Questions;

  // Left side poster image
  const leftPoster = projectId === 'proj-1'
    ? 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-peanut-fengmian.jpg'
    : projectId === 'proj-2'
    ? 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/aimart-fengmian.png'
    : projectId === 'proj-4'
    ? 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/yunying-1.jpg'
    : 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/xiaokabeijing.png';

  return (
    <section 
      id="product-background"
      className="relative w-full bg-[#050508] border-b border-white/10 py-24 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Dynamic Ambient Glow Behind Section */}
      <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-accent/[0.03] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-emerald-500/[0.02] rounded-full blur-[160px] pointer-events-none" />

      {/* Header Banner - Horizontal layout where title and poster are side-by-side */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center border-b border-white/10 pb-16 mb-16 relative z-10">
        
        {/* Left Side: Title Area */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center space-x-2.5 text-accent font-mono text-[10px] tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span>PROJECT CORE CONTEXT / 核心企划</span>
          </div>
          
          <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tighter leading-none">
            产品背景 <br />
            <span className="text-zinc-500 font-mono text-xl md:text-2xl font-light uppercase tracking-widest block mt-2">
              Product Background
            </span>
          </h2>
          
          <p className="font-sans text-xs md:text-sm text-zinc-500 leading-relaxed max-w-2xl">
            以严谨、高透明度的设计方法论，将原始零散的用户痛点层层剖析，推导并梳理出无缝匹配商业目标的交互设计策略。
          </p>
        </div>

        {/* Right Side: Elegant Small Poster Badge */}
        <div className="lg:col-span-4 flex justify-start lg:justify-end">
          <div 
            onClick={() => setZoomImage({ src: leftPoster, title: 'Product Background Spec' })}
            data-cursor="view"
            className="relative group overflow-hidden rounded-[24px] border border-white/10 bg-zinc-950/60 shadow-[0_30px_80px_rgba(0,0,0,0.8)] w-[166px] h-[240px] cursor-none select-none"
          >
            <div className="absolute inset-0 bg-radial-dark-glow opacity-30 z-10" />
            <img 
              src={leftPoster} 
              alt="Product Background Spec" 
              className="w-full h-full object-cover object-top opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out"
              style={{ width: '166px', height: '240px' }}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent z-15" />
          </div>
        </div>
      </div>

      {/* Full-Width Accordion Questions (Spans completely across the screen space) */}
      <div className="max-w-[1400px] mx-auto relative z-10 w-full">
        <div 
          className="space-y-1 border-t border-white/10 pt-4 relative animate-in fade-in duration-500"
          onMouseLeave={() => {
            setHoveredIndex(null);
            setIsInitialHoverEntry(true);
          }}
        >
          {questions.map((item, idx) => {
            const isExpanded = expandedIndex === idx;
            const isHovered = hoveredIndex === idx;
            
            // Dynamic text and button colors matching active states
            const isAnyHovered = hoveredIndex !== null;
            
            // Index Text Color
            let indexColor = "text-accent/85 transition-colors duration-300";
            if (!isExpanded && isHovered) {
              indexColor = "text-black font-black transition-colors duration-200";
            } else if (isAnyHovered && !isExpanded) {
              indexColor = "text-zinc-600 opacity-60 transition-colors duration-300";
            } else if (isExpanded) {
              indexColor = "text-accent font-bold transition-colors duration-300";
            }

            // Question Title Color
            let questionColor = "text-zinc-400 group-hover:text-white transition-colors duration-300";
            if (!isExpanded && isHovered) {
              questionColor = "text-black font-extrabold transition-colors duration-200";
            } else if (isAnyHovered && !isExpanded) {
              questionColor = "text-zinc-600 opacity-40 transition-colors duration-300";
            } else if (isExpanded) {
              questionColor = "text-white font-black transition-colors duration-300";
            }

            // Toggle Icon Button Classes
            let toggleBtnClasses = "border-white/10 bg-zinc-950 text-zinc-400 group-hover:text-white group-hover:border-white/20";
            if (!isExpanded && isHovered) {
              toggleBtnClasses = "bg-black border-black text-white scale-110 shadow-md transition-all duration-200";
            } else if (isAnyHovered && !isExpanded) {
              toggleBtnClasses = "border-white/5 bg-zinc-950/20 text-zinc-600 opacity-30 scale-95 transition-all duration-300";
            } else if (isExpanded) {
              toggleBtnClasses = "bg-accent-strong border-accent text-white shadow-[0_0_15px_color-mix(in_srgb,var(--color-accent)_40%,transparent)] transition-all duration-300";
            }

            return (
              <div 
                key={idx}
                ref={(el) => { itemRefs.current[idx] = el; }}
                className="relative border-b border-white/10 transition-colors duration-300"
              >
                {/* Header click-bar (Full width, contains white hover highlight & click wipe) */}
                <button
                  onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                  onMouseEnter={() => handleHoverItem(idx)}
                  className="w-full flex items-center justify-between py-6 md:py-8 text-left group transition-all relative z-10 px-4 rounded-xl select-none overflow-hidden"
                >
                  {/* 
                    Fluid Liquid Hover White Card:
                    - Initial entry expands vertically from center (scaleY 0 -> 1)
                    - Once active, sliding across cards uses layoutId with initial={false}, staying at 100% opacity with ~0.2s liquid dragging inertia lag
                  */}
                  {!isExpanded && isHovered && (
                    <motion.div
                      layoutId="hover-highlighter-badge"
                      initial={isInitialHoverEntry ? { scaleY: 0, opacity: 0 } : false}
                      animate={isInitialHoverEntry ? { scaleY: 1, opacity: 1 } : { opacity: 1 }}
                      exit={{ scaleY: 0, opacity: 0 }}
                      style={isInitialHoverEntry ? { originY: 0.5 } : undefined}
                      className="absolute inset-0 bg-white rounded-xl pointer-events-none z-0 shadow-[0_10px_35px_rgba(255,255,255,0.25)]"
                      transition={{
                        type: "spring",
                        stiffness: 75,
                        damping: 17,
                        mass: 1.35,
                      }}
                    />
                  )}

                  {/* 
                    Click Collapse-Up Animation:
                    When clicked to expand, a white background wipes up from the bottom edge to the top edge (originY: 0, scaleY: 1 -> 0)
                  */}
                  {isExpanded && (
                    <motion.div
                      key={`click-wipe-${idx}`}
                      initial={{ scaleY: 1 }}
                      animate={{ scaleY: 0 }}
                      style={{ originY: 0 }}
                      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 bg-white rounded-xl pointer-events-none z-0 shadow-lg"
                    />
                  )}

                  <div className="flex items-center space-x-6 md:space-x-8 relative z-10">
                    {/* Index Number */}
                    <span className={`font-mono text-sm md:text-base ${indexColor}`}>
                      {item.num}
                    </span>
                    
                    {/* Question text */}
                    <h3 className={`font-sans text-sm md:text-base lg:text-lg tracking-tight pr-4 ${questionColor}`}>
                      {item.question}
                    </h3>
                  </div>

                  {/* Toggle Indicator Button */}
                  <div className={`p-1.5 md:p-2 rounded-full border flex items-center justify-center relative z-10 ${toggleBtnClasses}`}>
                    {isExpanded ? (
                      <Minus className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    )}
                  </div>
                </button>

                {/* Animated Expandable Answer Panel (Seamlessly integrated inside item row without inner nested card container) */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden relative z-10"
                    >
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 20, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="pl-4 md:pl-14 pr-4 pb-12 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start"
                      >
                        
                        {/* Left Column: Mockup Image Container */}
                        <div className="lg:col-span-5 space-y-3">
                          <span className="inline-flex items-center space-x-1.5 font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                            <HelpCircle className="w-3 h-3 text-accent" />
                            <span>CLICK TO ZOOM // 视觉参考图（原始比例）</span>
                          </span>

                          <div 
                            onClick={() => setZoomImage({ src: item.image, title: item.question })}
                            data-cursor="view" /* Changes pointer into custom VIEW capsule */
                            className="relative w-full rounded-2xl overflow-hidden border border-white/10 bg-zinc-950/90 cursor-none group select-none shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex items-center justify-center p-2.5 min-h-[180px]"
                          >
                            <img 
                              src={item.image} 
                              alt={item.question} 
                              className="w-full h-auto max-h-[340px] object-contain rounded-xl opacity-90 group-hover:opacity-100 transition-all duration-300 ease-out"
                              referrerPolicy="no-referrer"
                            />

                            {/* Tag in bottom-left */}
                            <div className="absolute bottom-4 left-4 z-20 flex items-center space-x-2">
                              <span className="px-2 py-0.5 rounded bg-black/80 border border-white/10 text-zinc-300 font-mono text-[8px]">
                                {item.tag}
                              </span>
                            </div>

                            {/* Tiny hover icon hint */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-15 bg-black/30 backdrop-blur-[1px]">
                              <div className="p-3 rounded-full bg-accent-strong text-white shadow-lg">
                                <Eye className="w-5 h-5" />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right Column: Description text content & structured spec data */}
                        <div className="lg:col-span-7 space-y-6">
                          <div className="space-y-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded font-mono text-[9px] text-accent-light bg-accent/10 border border-accent/20 uppercase tracking-widest">
                              SPECIFICATION // {item.tag}
                            </span>
                            <p className="font-sans text-sm md:text-base text-zinc-300 leading-relaxed font-light">
                              {item.answer}
                            </p>
                          </div>

                          {/* Aesthetic System Indicators / HUD Metadata matching Image 4 styled widgets */}
                          <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-[10px] font-mono text-zinc-500">
                            <div>
                              <span className="text-zinc-500 block text-[8px] uppercase tracking-wider mb-0.5">METRIC_ID</span>
                              <span className="text-zinc-200">SYS_ANALYSIS_{item.num}</span>
                            </div>
                            <div>
                              <span className="text-zinc-500 block text-[8px] uppercase tracking-wider mb-0.5">STATUS</span>
                              <span className="text-accent font-medium">ACTIVE_RECON</span>
                            </div>
                            <div>
                              <span className="text-zinc-500 block text-[8px] uppercase tracking-wider mb-0.5">METHODOLOGY</span>
                              <span className="text-zinc-200">USER_INTERACTION_LAB</span>
                            </div>
                          </div>
                        </div>

                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Full-Screen Image Lightbox with Natural Aspect Ratio, Wheel Zoom, Right-Click Drag Pan */}
      {zoomImage && (
        <InteractiveImageLightbox
          src={zoomImage.src}
          alt={zoomImage.title}
          onClose={() => setZoomImage(null)}
        />
      )}

    </section>
  );
}
