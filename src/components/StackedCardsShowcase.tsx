import { useRef, useEffect, useState } from 'react';
import { Layers, Maximize2 } from 'lucide-react';
import InteractiveImageLightbox from './InteractiveImageLightbox';

interface CardItem {
  title: string;
  desc: string;
  tag: string;
  image: string;
}

interface StackedCardsShowcaseProps {
  projectId: string;
}

export default function StackedCardsShowcase({ projectId }: StackedCardsShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedCardIdx, setSelectedCardIdx] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Initialize immediately to prevent jump on reload
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const totalHeight = rect.height - window.innerHeight;
      if (totalHeight > 0) {
        const initialProgress = Math.max(0, Math.min(1, -rect.top / totalHeight));
        targetProgressRef.current = initialProgress;
        currentProgressRef.current = initialProgress;
        setScrollProgress(initialProgress);
      }
    }

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate scroll progress through the scroll container
      // 0 when the top of container meets top of viewport, 1 when the bottom meets the bottom of viewport
      const totalHeight = rect.height - viewportHeight;
      if (totalHeight > 0) {
        const progress = Math.max(0, Math.min(1, -rect.top / totalHeight));
        targetProgressRef.current = progress;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    let rafId: number;
    const updateLerp = () => {
      const diff = targetProgressRef.current - currentProgressRef.current;
      if (Math.abs(diff) > 0.0001) {
        // Damping factor of 0.06 provides a buttery, high-end weighted physical inertia/drag
        currentProgressRef.current += diff * 0.06;
        setScrollProgress(currentProgressRef.current);
      } else if (currentProgressRef.current !== targetProgressRef.current) {
        currentProgressRef.current = targetProgressRef.current;
        setScrollProgress(targetProgressRef.current);
      }
      rafId = requestAnimationFrame(updateLerp);
    };
    rafId = requestAnimationFrame(updateLerp);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // 9 gorgeous, highly detailed design cards matching each specific project theme
  const proj1Cards: CardItem[] = [
    {
      title: '01 / Peanut AI Kinetic Design System',
      desc: '花生 AI 动效设计系统总览，包含 400+ 套基于 Canvas 与 GSAP 的高品质 HTML 视频模版。',
      tag: 'KINETIC SYSTEM',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-3.jpg',
    },
    {
      title: '02 / Claude Prompt Tuning Matrix',
      desc: '结构化 XML/JSON 提示词调优规范，约束大模型生成代码不产生像素级折行或溢出。',
      tag: 'PROMPT TUNING',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-4.jpg',
    },
    {
      title: '03 / GSAP Physics Spring Damping',
      desc: '胡克定律与二次惯性阻尼算法应用，赋予转盘、黑胶与 HUD 控件拟真弹性重力。',
      tag: 'PHYSICS MOTION',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-5.jpg',
    },
    {
      title: '04 / Polar Coordinates Rotation Engine',
      desc: '极坐标系统解决离轴旋转卡顿与偏振缺陷，保障高帧率粒子流畅运行。',
      tag: 'CANVAS ENGINE',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-6.jpg',
    },
    {
      title: '05 / Cyberpunk HUD Interface Overlay',
      desc: '赛博朋克风高保真科技感 HUD 视效，打造具备好莱坞级视效的 AI 视频转场。',
      tag: 'HUD INTERACTIVE',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-7.jpg',
    },
    {
      title: '06 / Bilibili Danmaku Motion Framework',
      desc: '结合 B 站高能弹幕特性的弹簧阻尼字体卡点与微动效排版约束。',
      tag: 'DANMAKU FRAMEWORK',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-8.jpg',
    },
    {
      title: '07 / Dynamic Motion Concept & Packaging',
      desc: '高张力 AI MG 动态视觉包装与全场景核心模版视觉概念规范。',
      tag: 'MOTION PACKAGING',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-motion-fengmian.jpg',
    },
    {
      title: '08 / Multi-Scale Motion Template Production',
      desc: '适配多场景、多比例的视频动效模版生产流与高质量动效渲染管线。',
      tag: 'MOTION TEMPLATE',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-motion1.jpg',
    },
    {
      title: '09 / Project Final Overview & Deliverables',
      desc: '花生 AI 动效生产库与提示词规范全景收官总结，驱动生成质量与产能跨越式提升。',
      tag: 'FINAL SUMMARY',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-end.jpg',
    },
  ];

  const proj2Cards: CardItem[] = [
    {
      title: '01 / AI Mart Brand Architecture & Concept',
      desc: '黄金分割比例构建，结合多层微拟物透光渐变，确立硬核极客科技调性。',
      tag: 'BRAND CONCEPT',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/aimart-ai-1.jpg',
    },
    {
      title: '02 / Hyper-Lightweight Glass Cards System',
      desc: '3D 拟真物理卡牌，采用多重毛玻璃混合叠加，打造极致呼吸感深度与交互视界。',
      tag: 'UI SYSTEM',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/aimart-ai-2.jpg',
    },
    {
      title: '03 / Dynamic Interaction & Blueprint Reader',
      desc: '重新梳理 CAD 数据层级与阅读工具，进行功能视差解构与模块聚合。',
      tag: 'INTERACTIVE INTERFACE',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/aimart-ai-3.jpg',
    },
    {
      title: '04 / Project Final Summary & Specs',
      desc: 'AI Mart 品牌与界面系统全景收官总结，驱动全链路极客美学与商业价值落地。',
      tag: 'FINAL SUMMARY',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/aimart-end.jpg',
    },
  ];

  const proj3Cards: CardItem[] = [
    {
      title: '01 / KAPU Mascot Hand-Drawn Core',
      desc: '“健康不怕慢，噗噗有答案！”，设计活力滑板等全场景卡噗鸭 IP 动作。',
      tag: 'CHARACTER DESIGN',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/yemianfengmian.png',
    },
    {
      title: '02 / Nutrition Macro Dial Core',
      desc: '将蛋白质、碳水、脂肪数据合而为一的 1/2 圆弧型动态趣味记账仪表盘。',
      tag: 'UX PATTERN',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/xiaoka1.png',
    },
    {
      title: '03 / Habit Tracker Daily Routine',
      desc: '利用卡噗鸭成长积分系统与弹性连胜微动效奖励，消除卡路里焦虑。',
      tag: 'HABIT LOOP',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/xiaoka2.png',
    },
    {
      title: '04 / Light Calories Intake Logger',
      desc: '通过大物理触觉面积滑块与手绘蔬菜食物，降低繁琐的数据录入阻力。',
      tag: 'DATA INPUT',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/xiaoka3.png',
    },
    {
      title: '05 / Zen Meditation Audio System',
      desc: '内置声学白噪声呼吸频率计，动态结合卡噗鸭打坐放松视觉治愈时刻。',
      tag: 'MINDFULNESS',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/xiaoka4.png',
    },
    {
      title: '06 / Conversion Conversion Paywall',
      desc: '极佳的对比度层次，强视觉线索引导高转化套餐，页面跳转率提升38%。',
      tag: 'GROWTH UX',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/xiaoka5.png',
    },
    {
      title: '07 / Multi-Dimension Achiever Frame',
      desc: '趣味数据勋章归档和卡片海报分享，用萌感 IP 塑造用户社群荣誉羁绊。',
      tag: 'USER RETENTION',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/xiaoka6.png',
    },
    {
      title: '08 / Organic Health Companion Log',
      desc: '高频日常饮食卡片整理与自适应气泡建议，塑造极佳的生活健康小秘书。',
      tag: 'DAILY ASSISTANT',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/xiaoka7.png',
    },
  ];

  const proj4Cards: CardItem[] = [
    {
      title: '01 / “集星环游记”游戏化世界观与活动主视觉',
      desc: '以“小卡鸭”宇航员探索宇宙为视觉核心，构建春季集星探索世界观。',
      tag: 'CAMPAIGN KEY VISUAL',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/yunying-1.jpg',
    },
    {
      title: '02 / 健康微任务与能量瓶获取系统',
      desc: '将饮食打卡、运动达标、轻断食转化为能量瓶生成，游戏化提升活跃度。',
      tag: 'TASK LOOP',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/yunying-2.jpg',
    },
    {
      title: '03 / 星辰卡牌抽取与图鉴收集乐趣',
      desc: '沉浸式开卡动效与多阶卡牌图鉴收集，打造惊喜感与持续探索动力。',
      tag: 'CARD COLLECTION',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/yunying-3.jpg',
    },
    {
      title: '04 / 豪礼兑换中心与实物激励体系',
      desc: '集齐卡组可兑换运动手表等实体大礼，建立高感知激励回馈闭环。',
      tag: 'REWARD SYSTEM',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/yunying-4.jpg',
    },
    {
      title: '05 / 会员专属特权与商业变现增长',
      desc: '会员专属抽卡能量加速与限定星辰卡牌，有效带动付费会员转化率与功能渗透。',
      tag: 'CONVERSION FUNNEL',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/yunying-5.jpg',
    },
    {
      title: '06 / 运营设计全景沉淀与项目总结',
      desc: '小卡健康运营全链路设计规范与商业增长复盘，驱动品牌长效价值沉淀。',
      tag: 'FINAL SUMMARY',
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/yunying-end.jpg',
    },
  ];

  const cards: CardItem[] = projectId === 'proj-1'
    ? proj1Cards
    : projectId === 'proj-2'
    ? proj2Cards
    : projectId === 'proj-4'
    ? proj4Cards
    : proj3Cards;

  const headerTitle = projectId === 'proj-1'
    ? 'PEANUT AI KINETIC TEMPLATES & PROMPT SPEC'
    : projectId === 'proj-2'
    ? 'BRAND DESIGNS & SYSTEM SPEC'
    : projectId === 'proj-4'
    ? 'GAMIFIED OPERATIONS & CAMPAIGN SPEC'
    : 'IP DESIGN & CORE INTERFACES';

  return (
    <section 
      ref={containerRef}
      className="relative w-full bg-black border-b border-white/10"
      style={{ height: `${Math.max(550, cards.length * 70)}vh` }} // Height for comfortable scroll staging
    >
      {/* Sticky viewport frame to showcase the 3D deck */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden py-16 px-6">
        
        {/* Section title HUD header */}
        <div className="absolute top-10 left-10 z-10 hidden md:block select-none">
          <div className="flex items-center space-x-2 text-zinc-500 font-mono text-[9px] tracking-widest uppercase">
            <Layers className="w-3.5 h-3.5 text-[#0038FF]" />
            <span>INTERACTIVE ARTIFACT STACK // 3D CASCADE</span>
          </div>
          <h3 className="font-display font-black text-sm text-white tracking-widest uppercase mt-1">
            {headerTitle}
          </h3>
        </div>
 
        {/* Total indicator bubble HUD right */}
        <div className="absolute top-10 right-10 z-10 font-mono text-[10px] text-zinc-500 bg-zinc-950/80 border border-white/10 px-3 py-1 rounded-full hidden md:block select-none">
          DECK DEPTH: {cards.length} CARDS
        </div>
 
        {/* The 3D Stack container */}
        <div 
          className="relative w-full flex items-start justify-center"
          style={{ 
            maxWidth: isMobile ? '100%' : '1360px',
            height: isMobile ? '240px' : '765px'
          }}
        >
          {cards.map((card, idx) => {
            const H = isMobile ? 240 : 765;
            const gap = isMobile ? 28 : 48;

            const activeFloat = scrollProgress * (cards.length - 1);
            const diff = activeFloat - idx;

            let y = -diff * (H + gap);
            let scale = 1;
            let opacity = 1;
            const zIndex = 100 + idx;

            if (diff > 0) {
              // Active or Scrolled past (Shrinking and fading behind rapidly)
              // Shrink significantly to 0.5 and fade out completely by the time the next card is half-revealed (diff = 0.5)
              const t = Math.min(1, diff / 0.5);
              scale = 1 - t * 0.5; // Shrink from 1.0 down to 0.50
              opacity = Math.max(0, 1 - t); // Fade out completely
            } else {
              // Coming up or resting below
              scale = 1.0;
              // Fade in incoming cards smoothly between diff = -1.5 and diff = -1.0
              if (diff <= -1.5) {
                opacity = 0;
              } else if (diff < -1.0) {
                opacity = (diff + 1.5) / 0.5; // smooth fade in from 0 to 1
              } else {
                opacity = 1.0;
              }
            }

            return (
              <div
                key={idx}
                style={{
                  transform: `translateY(${y}px) scale(${scale})`,
                  opacity: opacity,
                  zIndex: zIndex,
                  pointerEvents: opacity < 0.1 ? 'none' : 'auto',
                  transition: 'transform 150ms cubic-bezier(0.25, 1, 0.5, 1), opacity 150ms cubic-bezier(0.25, 1, 0.5, 1)',
                  height: `${H}px`,
                }}
                onClick={() => setSelectedCardIdx(idx)}
                data-cursor="view" // Transforms pointer into our premium VIEW cursor automatically
                className="absolute w-[92%] md:w-full rounded-[24px] border border-white/10 overflow-hidden bg-[#07070b] shadow-[0_30px_70px_rgba(0,0,0,0.85)] cursor-none flex flex-col justify-end group select-none"
              >
                {/* Visual Backdrop Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-80 pointer-events-none" />
                
                {/* Image asset */}
                <img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover object-top opacity-85 group-hover:scale-[1.02] transition-transform duration-700 pointer-events-none"
                />

                {/* Badge tags */}
                <div className="absolute top-6 left-6 z-20 flex items-center space-x-2 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-zinc-400 font-mono text-[9px] uppercase tracking-wider">
                  <span>{card.tag}</span>
                </div>

                <div className="absolute top-6 right-6 z-20 bg-black/60 backdrop-blur-md border border-white/10 p-2 rounded-full text-white/50 group-hover:text-white transition-colors duration-300">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Detail titles */}
                <div className="p-6 md:p-8 z-20 text-left space-y-2 pointer-events-none">
                  <span className="font-mono text-[#0038FF] text-[10px] uppercase tracking-widest block">
                    SPEC SHEET #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <h4 className="font-display font-black text-xl md:text-2xl text-white tracking-tight leading-tight">
                    {card.title}
                  </h4>
                  <p className="font-sans text-xs text-zinc-400 leading-relaxed max-w-lg">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Indicator footer */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-40 select-none">
          <span className="font-mono text-[9px] tracking-widest uppercase text-zinc-500">SCROLL TO CASCADE STACK</span>
          <div className="w-1 h-8 bg-zinc-800 rounded-full overflow-hidden">
            <div 
              className="w-full h-1/3 bg-[#0038FF] rounded-full animate-bounce" 
              style={{ animationDuration: '2s' }}
            />
          </div>
        </div>

      </div>

      {/* Lightbox pop-up window modal with natural aspect ratio, wheel zoom, and drag pan */}
      {selectedCardIdx !== null && (
        <InteractiveImageLightbox
          src={cards[selectedCardIdx].image}
          alt={cards[selectedCardIdx].title}
          onClose={() => setSelectedCardIdx(null)}
        />
      )}
    </section>
  );
}
