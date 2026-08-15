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
      question: '用户反馈问题汇总 // User Feedback Summary',
      answer: '汇总首期公测版 5000+ 用户体验数据，发现 42% 用户反馈传统 AI 界面过于简陋呆板，缺乏交互时的反馈暗示；35% 用户在多平台切换时因组件风格不一产生极高的认知阻力；15% 的极客圈层用户迫切希望拥有一个高对比度、暗黑科技感、且具备‘卡牌式’物理拟真质感的极客应用舱。以下为深度挖掘的用户痛点心智矩阵。',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80',
      tag: 'USER_FEEDBACK_MATRIX'
    },
    {
      num: '02',
      question: '业务目标 // Business Objectives',
      answer: '建立全套具备硬核辨识度的‘超拟光电卡牌’（Hyper-Lightweight Cards）品牌符号，帮助 AI Mart 在发布初期迅速抢占极客社交与生产力赛道；重构旗下 2345 移动端与 CAD 看图王的核心原子级组件库，降低跨部门设计研发沟通损耗 30%，实现 100% 还原度的设计工程落地规范。',
      image: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=1600&q=80',
      tag: 'BUSINESS_PIPELINE_FLOW'
    },
    {
      num: '03',
      question: '设计目标：根据用户痛点得出设计目标 // Design Objectives',
      answer: '针对‘缺乏反馈暗示、产品同质化、高认知成本’等核心痛点，推导三大设计支柱：1. 【拟物回弹重力系统】让所有交互卡片拥有物理重力与阻尼弹性；2. 【暗黑高亮微光界面】用多层发光阴影与黄金分割几何排版形成降噪导流；3. 【原子级别 Figma Token 深度耦合】使设计图无缝直达开发代码。',
      image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1600&q=80',
      tag: 'DESIGN_SYSTEM_PILLARS'
    },
    {
      num: '04',
      question: '竞品分析 // Competitive Analysis',
      answer: '深入对比了 Midjourney Web 端、V0.dev、以及 Notion AI。竞品多采用极简工业感或清冷白灰色调，缺乏情感连接与沉浸式卡牌把玩感。AI Mart 另辟蹊径，将未来科幻感与经典桌面卡牌机制（Physical Deck Decking）深度融合，构建了极富把玩趣味的卡牌信息层级与交互视域。',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1600&q=80',
      tag: 'COMPETITIVE_MATRIX_VIEW'
    },
    {
      num: '05',
      question: '情绪版 // Moodboard Inspiration',
      answer: '设计灵感源于塞伯朋克黑客终端、硬核太空舱仪表面板、高级定制跑车发光饰板以及实体集换式卡牌（TCG）。通过‘超深背景底色 + 拟光悬浮边缘 + 物理压凹反差’的视觉拼贴，确立了极致硬核、高频互动、未来奢华的独特极客美学基因，为团队提供核心设计方向灵感。',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/qingxuban.png',
      tag: 'ESTHETIC_MOODBOARD'
    },
    {
      num: '06',
      question: '颜色定义 // Color Token Definition',
      answer: '主色：#F97316（极客战机高能橙，赋予核心视点强视效高能亮眼光晕）；辅色：#10B981（科技绿安全指标，用于成功或安全指标常态）；背景：#050508（宇宙深空高密灰黑色，消除多余物理杂光）；卡片底板：#0A0A0F（深度质感太空舱舱门黑色，呈现微光溢出的多层折射与高阶立体阴影）。',
      image: 'https://images.unsplash.com/photo-1502691876148-a84978e59fa8?auto=format&fit=crop&w=1600&q=80',
      tag: 'COLOR_TOKENS_SYSTEM'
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
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80',
      tag: 'AI_BUG_MATRIX_DATA'
    },
    {
      num: '02',
      question: '业务目标 // Business Objectives',
      answer: '构建哔哩哔哩「花生 AI」底层动效模版与提示词（Prompt）约束体系，产出 400+ 套高品质 MG 交互动效模版，使大模型直接生成 HTML/Canvas 动画代码的通过率提升至 98.5% 以上，大幅降低人工修复成本。',
      image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1600&q=80',
      tag: 'PROMPT_SYSTEM_TARGETS'
    },
    {
      num: '03',
      question: '设计目标：根据痛点得出设计目标 // Design Objectives',
      answer: '围绕‘提升生成稳定性、注入高级物理质感、反哺算法引擎’三大核心，确定目标：1. 【结构化 Prompt 规则约束】将设计原则量化为硬规则代码限制；2. 【GSAP 物理阻尼阻抗算法】赋予 2D/3D 动效重力与弹簧回弹；3. 【缺陷归档白皮书】引导引擎迭代。',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=80',
      tag: 'KINETIC_DESIGN_PILLARS'
    },
    {
      num: '04',
      question: '竞品与行业标杆分析 // Competitive Analysis',
      answer: '对比 Runway, Pika, Sora 等 AI 视频工具。竞品在文字动效与局部高频微动效上普遍存在机械卡顿或排版撕裂。花生 AI 动效库融合 B 站弹幕文化与极客科技美学，打造高流畅、弹性自然且高度拟真的动画体验。',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80',
      tag: 'COMPETITIVE_AI_MOTION'
    },
    {
      num: '05',
      question: '情绪版与动效基因 // Moodboard & Motion DNA',
      answer: '灵感汲取自 B 站高能弹幕、赛博朋克 HUD 视效、黑胶唱片物理旋转以及胡克定律弹簧回弹。以高饱和调性、流式几何网格与高帧率粒子运动，传达出充满灵动节奏与好莱坞级质感的 AI 视频视觉基底。',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/qingxuban.png',
      tag: 'CYBER_MOTION_MOODBOARD'
    },
    {
      num: '06',
      question: '颜色与视觉 Token 定义 // Color Token Definition',
      answer: '主色：#0038FF（克莱因蓝高能脉冲，注入强科技感染力）；辅色：#FB7299（B 站经典高饱和哔哩粉，点亮高能卡点）；背景：#050508（宇宙深空高密暗黑 Canvas）；文本与高光：#FFFFFF & #3B82F6（发光轨迹线框）。',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1600&q=80',
      tag: 'BILIBILI_COLOR_SYSTEM'
    }
  ];

  const questions = projectId === 'proj-1'
    ? proj1Questions
    : projectId === 'proj-2'
    ? proj2Questions
    : proj3Questions;

  // Left side poster image
  const leftPoster = projectId === 'proj-1'
    ? 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80'
    : projectId === 'proj-2'
    ? 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1000&q=80'
    : 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/xiaokabeijing.png';

  return (
    <section 
      id="product-background"
      className="relative w-full bg-[#050508] border-b border-white/10 py-24 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Dynamic Ambient Glow Behind Section */}
      <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-[#0038FF]/[0.03] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-emerald-500/[0.02] rounded-full blur-[160px] pointer-events-none" />

      {/* Header Banner - Horizontal layout where title and poster are side-by-side */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center border-b border-white/10 pb-16 mb-16 relative z-10">
        
        {/* Left Side: Title Area */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center space-x-2.5 text-[#0038FF] font-mono text-[10px] tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0038FF] animate-pulse" />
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
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out"
              style={{ width: '166px', height: '240px' }}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent z-15" />
            
            {/* Holographic info badge inside left poster */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl border border-white/5 bg-black/60 backdrop-blur-md z-20 pointer-events-none">
              <span className="block font-mono text-[9px] text-[#0038FF] tracking-wider mb-0.5">RESEARCH INCEPTION</span>
              <span className="font-sans text-[11px] text-zinc-400 font-medium">SYSTEM CONCEPT ARCHITECTURE SPEC-01</span>
            </div>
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
            let indexColor = "text-[#0038FF]/85 transition-colors duration-300";
            if (!isExpanded && isHovered) {
              indexColor = "text-black font-black transition-colors duration-200";
            } else if (isAnyHovered && !isExpanded) {
              indexColor = "text-zinc-600 opacity-60 transition-colors duration-300";
            } else if (isExpanded) {
              indexColor = "text-[#0038FF] font-bold transition-colors duration-300";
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
              toggleBtnClasses = "bg-[#0038FF] border-[#0038FF] text-white shadow-[0_0_15px_rgba(0,56,255,0.4)] transition-all duration-300";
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
                            <HelpCircle className="w-3 h-3 text-[#0038FF]" />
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
                              <div className="p-3 rounded-full bg-[#0038FF] text-white shadow-lg">
                                <Eye className="w-5 h-5" />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right Column: Description text content & structured spec data */}
                        <div className="lg:col-span-7 space-y-6">
                          <div className="space-y-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded font-mono text-[9px] text-[#3B82F6] bg-[#0038FF]/10 border border-[#0038FF]/20 uppercase tracking-widest">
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
                              <span className="text-[#0038FF] font-medium">ACTIVE_RECON</span>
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
