import { Cpu, Layout, Zap, Flame, Shield, Compass } from 'lucide-react';
import { Advantage } from '../types';

export default function Advantages() {
  const advantages: Advantage[] = [
    {
      icon: 'zap',
      title: '高帧率动效调优与渲染',
      description: '极致优化 DOM 重绘重排。熟练运用 GPU 硬件加速、Will-Change 微调、GSAP Timeline 精准时序调度，保障页面在大粒子量 Canvas / SVG 形变下的 60/120fps 高刷体验。',
      stats: '< 3ms',
      label: '单帧渲染开销'
    },
    {
      icon: 'cpu',
      title: '复杂底层动画算法编写',
      description: '跳出常规预设限制。具备深厚的向量物理阻尼力场、流体动力学、牛顿力学弹簧仿真与仿射矩阵形变等数学和算法底座，编写定制的高阶动态控制数学模型。',
      stats: '100%',
      label: '自主数学公式编写'
    },
    {
      icon: 'layout',
      title: '全栈交互开发与架构体系',
      description: '精通 React / Vite 高阶底层配置，能独立搭建微前端打包流程。深刻理解动效在 H5 运营活动中高并发性能约束，为商业方案提供完美的动态框架开发方案。',
      stats: '500K+',
      label: 'H5 独立承载并发'
    }
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case 'zap': return <Zap className="w-5 h-5 text-orange-400" />;
      case 'cpu': return <Cpu className="w-5 h-5 text-orange-400" />;
      case 'layout': return <Layout className="w-5 h-5 text-orange-400" />;
      default: return <Compass className="w-5 h-5 text-orange-400" />;
    }
  };

  return (
    <section id="advantages" className="py-24 md:py-32 bg-[#050508] relative">
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1700px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col mb-16 md:mb-24">
          <div className="flex items-center space-x-2 text-orange-400 font-mono text-[10px] tracking-widest uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
            <span>03 / MY ADVANTAGES</span>
          </div>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight">
            以技术底座支撑极致创意体验
          </h2>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {advantages.map((adv, idx) => (
            <div
              key={idx}
              className="p-8 md:p-10 border border-white/5 rounded-2xl bg-zinc-900/10 hover:border-orange-500/20 hover:bg-zinc-900/20 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-6">
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {getIcon(adv.icon)}
                </div>

                <div className="space-y-3">
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-orange-400 transition-colors duration-300">
                    {adv.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-zinc-500 leading-relaxed">
                    {adv.description}
                  </p>
                </div>
              </div>

              {/* Bottom Stat Block */}
              <div className="border-t border-white/5 pt-6 mt-8 flex items-baseline justify-between">
                <span className="font-mono text-zinc-600 text-xs">STATISTICS</span>
                <div className="text-right">
                  <span className="block font-display font-bold text-xl md:text-2xl text-white">
                    {adv.stats}
                  </span>
                  <span className="block font-sans text-[10px] text-zinc-500 uppercase tracking-widest">
                    {adv.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
