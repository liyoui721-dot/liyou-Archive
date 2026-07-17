import { useRef, useEffect, useState } from 'react';
import { X, Layers, Maximize2 } from 'lucide-react';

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

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate scroll progress through the scroll container
      // 0 when the top of container meets top of viewport, 1 when the bottom meets the bottom of viewport
      const totalHeight = rect.height - viewportHeight;
      if (totalHeight > 0) {
        const progress = Math.max(0, Math.min(1, -rect.top / totalHeight));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isMart = projectId === 'proj-2';

  // 8 gorgeous, highly detailed design cards matching each specific project theme
  const cards: CardItem[] = isMart
    ? [
        {
          title: '01 / AI Mart Logo & Brand Mark',
          desc: '黄金分割比例构建，结合多层微拟物透光渐变，确立硬核科技调性。',
          tag: 'BRAND CONCEPT',
          image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '02 / Hyper-Lightweight Glass Cards',
          desc: '3D 拟真物理卡牌，采用多重毛玻璃混合叠加，打造极致呼吸感深度。',
          tag: 'UI PATTERN',
          image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '03 / C4D Emotional 3D Spheres',
          desc: '定制渲染的金属镀膜光泽质感球体，融入微秒级交互阻尼质感。',
          tag: '3D ASSET',
          image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '04 / CAD Blueprint Reader Interface',
          desc: '重新梳理 CAD 数据层级与阅读工具，进行功能视差解构与模块聚合。',
          tag: 'UX REDESIGN',
          image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '05 / Atomic Design Token Matrix',
          desc: '覆盖 45+ 基础控件与复杂状态机，构建完美契合开发的 Figma Tokens。',
          tag: 'DESIGN SYSTEM',
          image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '06 / Weather Radar Adaptive Flow',
          desc: '轻量级气象卡片微动效，利用微秒级物理重力惯性算法进行视觉降噪。',
          tag: 'INTERACTIVE INTERFACE',
          image: 'https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '07 / Holographic Interface Particles',
          desc: '多层次磨砂网格与极光颗粒悬浮，营造次世代全息舱交互细节。',
          tag: 'HUD INTERACTIVE',
          image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '08 / Extreme Geeks Grid Showcase',
          desc: '专为极客圈层定制的高对比暗系面板，全链路冷启动商业调性呈现。',
          tag: 'MOBILE APPS',
          image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
        },
      ]
    : [
        {
          title: '01 / KAPU Mascot Hand-Drawn Core',
          desc: '“健康不怕慢，噗噗有答案！”，设计活力滑板等全场景卡噗鸭 IP 动作。',
          tag: 'CHARACTER DESIGN',
          image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '02 / Nutrition Macro Dial Core',
          desc: '将蛋白质、碳水、脂肪数据合而为一的 1/2 圆弧型动态趣味记账仪表盘。',
          tag: 'UX PATTERN',
          image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '03 / Habit Tracker Daily Routine',
          desc: '利用卡噗鸭成长积分系统与弹性连胜微动效奖励，消除卡路里焦虑。',
          tag: 'HABIT LOOP',
          image: 'https://images.unsplash.com/photo-1518481612222-68bbe828ecd1?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '04 / Light Calories Intake Logger',
          desc: '通过大物理触觉面积滑块与手绘蔬菜食物，降低繁琐的数据录入阻力。',
          tag: 'DATA INPUT',
          image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '05 / Zen Meditation Audio System',
          desc: '内置声学白噪声呼吸频率计，动态结合卡噗鸭打坐放松视觉治愈时刻。',
          tag: 'MINDFULNESS',
          image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '06 / Conversion Conversion Paywall',
          desc: '极佳的对比度层次，强视觉线索引导高转化套餐，页面跳转率提升38%。',
          tag: 'GROWTH UX',
          image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '07 / Multi-Dimension Achiever Frame',
          desc: '趣味数据勋章归档和卡片海报分享，用萌感 IP 塑造用户社群荣誉羁绊。',
          tag: 'USER RETENTION',
          image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
        },
        {
          title: '08 / Organic Health Companion Log',
          desc: '高频日常饮食卡片整理与自适应气泡建议，塑造极佳的生活健康小秘书。',
          tag: 'DAILY ASSISTANT',
          image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
        },
      ];

  return (
    <section 
      ref={containerRef}
      className="relative w-full bg-black border-b border-white/10"
      style={{ height: '550vh' }} // Height for comfortable scroll staging
    >
      {/* Sticky viewport frame to showcase the 3D deck */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden py-16 px-6">
        
        {/* Section title HUD header */}
        <div className="absolute top-10 left-10 z-10 hidden md:block select-none">
          <div className="flex items-center space-x-2 text-zinc-500 font-mono text-[9px] tracking-widest uppercase">
            <Layers className="w-3.5 h-3.5 text-orange-500" />
            <span>INTERACTIVE ARTIFACT STACK // 3D CASCADE</span>
          </div>
          <h3 className="font-display font-black text-sm text-white tracking-widest uppercase mt-1">
            {isMart ? 'BRAND DESIGNS & SYSTEM SPEC' : 'IP DESIGN & CORE INTERFACES'}
          </h3>
        </div>
 
        {/* Total indicator bubble HUD right */}
        <div className="absolute top-10 right-10 z-10 font-mono text-[10px] text-zinc-500 bg-zinc-950/80 border border-white/10 px-3 py-1 rounded-full hidden md:block select-none">
          DECK DEPTH: 8 CARDS
        </div>
 
        {/* The 3D Stack container */}
        <div className="relative w-full max-w-[1150px] h-[62vh] md:h-[70vh] flex items-center justify-center">
          {cards.map((card, idx) => {
            // Apply the mathematically sound card stack calculations
            // cardProgress represents progress offset for this card
            // 7 segments between 8 cards (scrollProgress from 0 to 1)
            const activeFloat = scrollProgress * 7;
            const diff = activeFloat - idx;
 
            let y = 0;
            let scale = 1;
            let opacity = 0;
            let zIndex = 10;
 
            if (diff > 0) {
              // Active or Scrolled past (Shrinking and sliding up-backwards)
              y = -diff * 100; // Slide up and away slightly
              scale = Math.max(0.65, 1 - diff * 0.35); // Scale down to 0.65
              opacity = Math.max(0, 1 - diff); // Fade out
              zIndex = 100 - Math.floor(diff);
            } else if (diff >= -1) {
              // Coming up (rolling up as the active card fades out)
              // We delay the roll-up until the active card is already significantly faded (e.g. diff for next card is > -0.6)
              const t_in = Math.min(1, Math.max(0, (diff + 1) * 1.6 - 0.6));
              const easeInT = t_in * t_in * (3 - 2 * t_in); // Smooth ease-in-out curve
              
              opacity = easeInT;
              scale = 0.92 + easeInT * 0.08; // scale up to 1.0
              y = (1 - easeInT) * 600; // slide up from 600px below
              zIndex = 150; // on top of the fading out card
            } else {
              // Far in the future, completely hidden
              opacity = 0;
              scale = 0.92;
              y = 600;
              zIndex = 10;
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
                }}
                onClick={() => setSelectedCardIdx(idx)}
                data-cursor="view" // Transforms pointer into our premium VIEW cursor automatically
                className="absolute w-full h-full rounded-[24px] border border-white/10 overflow-hidden bg-[#07070b] shadow-[0_30px_70px_rgba(0,0,0,0.85)] cursor-none flex flex-col justify-end group select-none"
              >
                {/* Visual Backdrop Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-80 pointer-events-none" />
                
                {/* Image asset */}
                <img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-[1.02] transition-transform duration-700 pointer-events-none"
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
                  <span className="font-mono text-orange-500 text-[10px] uppercase tracking-widest block">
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
              className="w-full h-1/3 bg-orange-500 rounded-full animate-bounce" 
              style={{ animationDuration: '2s' }}
            />
          </div>
        </div>

      </div>

      {/* Lightbox pop-up window modal */}
      {selectedCardIdx !== null && (
        <div
          onClick={() => setSelectedCardIdx(null)}
          className="fixed inset-0 z-[100000] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-12 cursor-pointer transition-opacity duration-300"
        >
          {/* Close HUD notice */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-widest uppercase text-zinc-400 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full z-10 flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
            <span>CLICK ANYWHERE TO CLOSE / 点击任意处关闭</span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCardIdx(null);
            }}
            className="absolute top-6 right-6 p-3 rounded-full bg-zinc-900 border border-white/10 text-white hover:text-orange-500 hover:border-orange-500/30 transition-all z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Expanded Card Showcase */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[92vw] lg:max-w-[1380px] w-full aspect-[16/10] max-h-[85vh] lg:max-h-[88vh] rounded-3xl overflow-hidden border border-white/10 bg-zinc-950 flex flex-col justify-end p-8 md:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.9)] animate-in fade-in zoom-in-95 duration-200"
          >
            <img
              src={cards[selectedCardIdx].image}
              alt={cards[selectedCardIdx].title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none" />

            <div className="z-10 text-left space-y-3 max-w-2xl select-none">
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 rounded bg-orange-500/10 border border-orange-500/20 text-orange-400 font-mono text-[9px] uppercase">
                  {cards[selectedCardIdx].tag}
                </span>
                <span className="text-zinc-500 font-mono text-[10px]">RAW_SPEC_FILE_0{selectedCardIdx + 1}.DNG</span>
              </div>
              <h3 className="font-display font-black text-2xl md:text-4xl text-white tracking-tighter leading-none">
                {cards[selectedCardIdx].title}
              </h3>
              <p className="font-sans text-sm text-zinc-300 leading-relaxed">
                {cards[selectedCardIdx].desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
