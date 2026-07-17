import { Mail, Phone, MapPin, Calendar, Terminal, GraduationCap, Award, Briefcase, ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function Experience() {
  const experiences = [
    {
      company: '上海哔哩哔哩科技有限公司 (bilibili)',
      role: 'AI 视觉设计实习生',
      dept: '花生 AI 项目组',
      period: '2026.06 - 至今',
      bullets: [
        '在花生 AI 项目组担任 AI 视觉设计实习生，负责利用 Claude 等大语言模型生成高质量 HTML 交互动画、或利用插件制作 AI MG 动效模版供产品生产调用。',
        '精通 AI 提示词调优（Prompt Engineering），从底层生成逻辑进行反复调试与设计反哺，独立产出 150+ 套高品质 MG 动效模版，极大丰富了花生 AI 产出视频的视觉细节与动态张力。',
        '系统化整理和归档 AI 视觉生成缺陷，将其转化为高精度的设计指令规范，为开发团队迭代 AI 视频算法提供了切实可行的设计参考与提示词优化方案。',
      ],
      tags: ['Claude AI', 'HTML5 动效', 'MG 动画', 'Prompt 调优', 'SVG 渲染']
    },
    {
      company: '上海二三五网络科技有限公司 (235 Network)',
      role: 'UI 设计实习生',
      dept: '移动王牌产品部',
      period: '2026.03 - 2026.05',
      bullets: [
        '主导 0-1 移动端 AI 创新应用「AI Mart App」的品牌视觉规范建立与界面设计，涵盖 Logo、全套情感化图标库、高品质卡牌质感界面，确保冷启动产品的高辨识度与硬核科技调性。',
        '参与「2345天气王」及「看图王 CAD」等多款千万级装机量产品的周期性 UI 改版与视觉重塑，精简与统一了数十个底层交互控件，推动设计资源模块化复用。',
        '通过系统化构建与输出工程组件规范，使设计交付至开发端的一次性通过率提升 30%，大幅缩短了跨部门敏捷迭代周期。',
      ],
      tags: ['Figma', 'UI/UX 规范', '0-1 产品孵化', 'CAD 界面重构', 'Icon 设计']
    }
  ];

  const awards = [
    { name: '第十六届中国好创意设计大赛', rank: '国赛一等奖', level: 'National 1st' },
    { name: '蓝桥杯全国软件和信息技术专业人才大赛', rank: '国赛二等奖', level: 'National 2nd' },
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
    <section id="experience" className="py-24 bg-[#050508] relative border-b border-white/10">
      {/* Dynamic ambient lights */}
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-orange-500/[0.03] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-amber-500/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1700px] mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-16 border-b border-white/10 mb-16">
          <div className="lg:col-span-8">
            <div className="flex items-center space-x-2 text-orange-500 font-mono text-xs tracking-widest uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
              <span>01 // RESUME & PROFILE</span>
            </div>
            <h2 className="font-display font-black text-4xl md:text-7xl text-white tracking-tighter uppercase leading-none">
              WORK & HONOR
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pt-8">
            <p className="font-sans text-xs text-zinc-500 uppercase tracking-widest leading-relaxed">
              专注于前沿 HTML 动效模版、UI 体验重构、品牌情绪系统的跨界创作者。将极致的设计美学注入代码逻辑。
            </p>
          </div>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Block: Basic Profile & Education (5 cols) */}
          <div className="lg:col-span-5 space-y-12">
            
            {/* Holographic ID Badge */}
            <div className="p-8 border border-white/10 rounded-2xl bg-zinc-950/40 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/[0.04] rounded-full blur-2xl group-hover:bg-orange-500/[0.08] transition-all duration-500" />
              
              <div className="flex justify-between items-start mb-8">
                <div className="flex space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-500/40" />
                  <span className="w-2 h-2 rounded-full bg-yellow-500/40" />
                  <span className="w-2 h-2 rounded-full bg-green-500/40" />
                </div>
                <Terminal className="w-4 h-4 text-zinc-700 group-hover:text-orange-500 transition-colors" />
              </div>

              <div className="flex items-center space-x-6 mb-8">
                <div className="w-16 h-16 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-500 font-display font-black text-3xl shadow-lg">
                  YW
                </div>
                <div>
                  <h3 className="font-display font-black text-2xl text-white tracking-tight">张 译 文</h3>
                  <p className="font-mono text-zinc-500 text-[10px] tracking-widest uppercase mt-0.5">ZHANG YIWEN / DESIGNER</p>
                </div>
              </div>

              {/* Grid data */}
              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6 text-xs font-mono">
                <div>
                  <span className="text-zinc-600 block text-[9px] uppercase tracking-wider mb-1">PHONE</span>
                  <span className="text-zinc-300">136-1710-373</span>
                </div>
                <div>
                  <span className="text-zinc-600 block text-[9px] uppercase tracking-wider mb-1">EMAIL</span>
                  <span className="text-zinc-300">1092180748@qq.com</span>
                </div>
                <div className="mt-2">
                  <span className="text-zinc-600 block text-[9px] uppercase tracking-wider mb-1">WECHAT</span>
                  <span className="text-zinc-300">_70pupu</span>
                </div>
                <div className="mt-2">
                  <span className="text-zinc-600 block text-[9px] uppercase tracking-wider mb-1">LOCATION</span>
                  <span className="text-orange-500">上海市 / 上海徐汇</span>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 mt-6 flex justify-between font-mono text-[9px] text-zinc-600">
                <span>PLATFORM: FIGMA_AND_CLAUDE</span>
                <span>STATUS: ACTIVE_100%</span>
              </div>
            </div>

            {/* Education Board */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-white border-b border-white/5 pb-3">
                <GraduationCap className="w-5 h-5 text-orange-500" />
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
                <p className="font-sans text-xs text-zinc-500 leading-relaxed pt-2 border-t border-white/5">
                  {education.highlights}
                </p>
              </div>
            </div>

            {/* Quick Skills Tags */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-white border-b border-white/5 pb-3">
                <Sparkles className="w-4 h-4 text-orange-500" />
                <span className="font-display font-bold text-xs uppercase tracking-wider">CREATIVE TOOLKIT</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Figma', 'Sketch', 'C4D', 'Illustrator', 'Claude Code', 'Midjourney', '即梦 AI', 'Web Animation', 'GSAP', 'CSS Canvas'].map((sk) => (
                  <span
                    key={sk}
                    className="px-3 py-1.5 rounded-md bg-white/5 border border-white/5 font-mono text-[10px] text-zinc-400 hover:text-white hover:border-orange-500/30 transition-all cursor-default"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Block: Professional Experience & National Awards (7 cols) */}
          <div className="lg:col-span-7 space-y-16">
            
            {/* Work Experiences */}
            <div className="space-y-8">
              <div className="flex items-center space-x-3 text-white border-b border-white/5 pb-3">
                <Briefcase className="w-5 h-5 text-orange-500" />
                <h4 className="font-display font-bold text-lg tracking-tight uppercase">工作经历</h4>
              </div>

              <div className="space-y-10">
                {experiences.map((exp, idx) => (
                  <div key={idx} className="relative pl-6 md:pl-8 border-l border-white/10 group">
                    {/* Bullet pointer */}
                    <div className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-zinc-800 border border-zinc-700 group-hover:bg-orange-500 group-hover:border-orange-400 transition-colors duration-300" />
                    
                    <div className="space-y-4">
                      {/* Company Name & Period */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h5 className="font-sans font-bold text-base text-white group-hover:text-orange-500 transition-colors duration-300">
                            {exp.company}
                          </h5>
                          <p className="font-mono text-xs text-orange-400/80 mt-1">
                            {exp.role} <span className="text-zinc-600">|</span> <span className="text-zinc-500 font-sans">{exp.dept}</span>
                          </p>
                        </div>
                        <span className="font-mono text-[10px] text-zinc-500 tracking-wider">
                          {exp.period}
                        </span>
                      </div>

                      {/* Bullet paragraphs */}
                      <ul className="space-y-2.5 text-xs text-zinc-400 leading-relaxed font-sans">
                        {exp.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="list-disc pl-1 ml-3 marker:text-orange-500/70">
                            {b}
                          </li>
                        ))}
                      </ul>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full bg-orange-500/5 border border-orange-500/10 font-mono text-[9px] text-orange-400/80 uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* National Awards Board */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-white border-b border-white/5 pb-3">
                <Award className="w-5 h-5 text-orange-500" />
                <h4 className="font-display font-bold text-lg tracking-tight uppercase">荣誉奖项</h4>
              </div>

              {/* Table-like list of awards */}
              <div className="border border-white/10 rounded-2xl overflow-hidden bg-zinc-950/20 divide-y divide-white/5">
                {awards.map((aw, idx) => (
                  <div
                    key={idx}
                    className="p-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors group/aw"
                  >
                    <div className="flex items-center space-x-4">
                      <span className="font-mono text-zinc-700 text-xs group-hover/aw:text-orange-500 transition-colors">
                        {(idx + 1).toString().padStart(2, '0')}
                      </span>
                      <span className="font-sans font-medium text-xs text-zinc-300 group-hover/aw:text-white transition-colors">
                        {aw.name}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-right">
                      <span className="font-sans text-xs font-bold text-orange-500">
                        {aw.rank}
                      </span>
                      <span className="hidden sm:inline-block font-mono text-[9px] text-zinc-600 bg-white/5 px-2 py-0.5 rounded uppercase">
                        {aw.level}
                      </span>
                    </div>
                  </div>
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
                <span className="text-orange-500 font-sans text-3xl md:text-5xl">✦</span>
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
                <span className="text-orange-500/50 font-sans text-3xl md:text-5xl">★</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
