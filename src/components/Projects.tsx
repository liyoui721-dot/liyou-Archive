import { useState } from 'react';
import { ArrowUpRight, Award, ShieldAlert, Sparkles, ExternalLink } from 'lucide-react';
import { Project } from '../types';

interface ProjectsProps {
  onSelectProject?: (id: string) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  const projectsList: Project[] = [
    {
      id: 'proj-1',
      title: '哔哩哔哩花生AI音色业务UIUX设计/高级MG动画生产库',
      category: 'AI 视觉设计 / 动效生成开发 / Prompt 调优',
      description: '负责花生AI的体验及视觉设计。负责利用 Claude 编写高质量 HTML 交互代码及运用 AI 插件定制高张力、流畅的 AI MG 动效模版。通过 Prompt 精细调优，独立产出 400+ 套高质量 MG 动效模版，极大提升了花生 AI 的视频成片美感、转场张力及构图流畅度。针对 AI 视频生成中的配对偏差、排版冲突、配色失衡等缺陷，沉淀skill提效70%，反哺 AI 视觉。',
      tech: ['Claude Code', 'HTML Canvas', 'GSAP Animation', 'Prompt Tuning', 'MG Templates'],
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-peanut-fengmian.jpg',
    },
    {
      id: 'proj-2',
      title: '2345AI MART APP&王牌智剪UI改版设计',
      category: 'UI/UX 体验设计 / 品牌视觉升级 / 0-1 新品孵化',
      description: '负责上海二三五网络科技有限公司移动智能产品线的全链路视觉重构。主导 0-1 全新孵化应用「AI Mart App」的品牌视觉概念设计，手绘及渲染品牌 Logo、成套微拟物化/高辨识度情感图标库，开创「高科技卡牌感」核心界面风格，赋能产品低成本冷启动。同时周期性迭代「2345 天气王」、「看图王 CAD」核心界面与交互细节，抽象提炼数十项组件化控制样式，提速后续开发流。',
      tech: ['Figma UI', 'Brand System', 'Asset Export', 'C4D Modeling', 'Component Library'],
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/aimart-fengmian.png',
    },
    {
      id: 'proj-3',
      title: '小卡健康APP改版重设计&IP设计',
      category: '移动端体验改版 / IP 形象手绘设计 / 场景动效重塑',
      description: '主导健康记录与饮食追踪产品「小卡健康」全流程设计。针对信息流冗余散乱、会员转化核心触点不明显等交互痛点，整合横向核心宏量营养素仪表盘，强化交互引导。并为品牌量身定制开发了超级 IP 鸭「卡噗 KAPU」（健康不怕慢，噗噗有答案！），手绘及延展慢跑、滑板、冲浪、滑雪等服装动作体系。重构会员变现核心页面，通过视觉降噪与强对比指引，会员付费页面跳转转化率和数据录入率表现惊艳。',
      tech: ['Mascot Design', 'Character Styling', 'Interactive Proto', 'UX Redesign', 'Mobile App'],
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/xiaokabeijing.png',
    },
    {
      id: 'proj-4',
      title: '小卡健康运营设计',
      category: '游戏化运营活动 / 品牌 IP 深度联动 / 商业增长转化',
      description: '小卡健康APP借势春季健康管理热潮，以IP“小卡鸭”为核心打造“集星环游记”游戏化运营活动，通过每日饮食、运动、轻断食等健康任务获取能量瓶抽取星辰卡牌，集齐可赢运动手表等豪礼，将枯燥的健康管理转化为一场有陪伴感、有惊喜奖励的星际探索之旅，从而提升会员转化、日活与核心功能渗透。',
      tech: ['Gamification', 'Activity Operations', 'IP Interaction', 'Growth Funnel', 'Reward System'],
      image: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/yunying-1.jpg',
    }
  ];

  return (
    <section id="projects" className="py-24 bg-[#050508] relative border-b border-white/10">
      {/* Dynamic ambient background light */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-[#0038FF]/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1700px] mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-16 border-b border-white/10 mb-16">
          <div className="lg:col-span-8">
            <div className="flex items-center space-x-2 text-[#0038FF] font-mono text-xs tracking-widest uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0038FF]"></span>
              <span>02 // PORTFOLIO CASE STUDIES</span>
            </div>
            <h2 className="font-display font-black text-4xl md:text-7xl text-white tracking-tighter uppercase leading-none">
              FEATURED WORKS
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pt-8">
            <p className="font-sans text-xs text-zinc-500 uppercase tracking-widest leading-relaxed">
              剔除模板化的平庸设计，本作品集仅呈现融入了 AI 自动化提效、底层算法思维、手绘插画 IP 和多链路商业思考的标杆案例。
            </p>
          </div>
        </div>

        {/* Dynamic Cards Stack Layout */}
        <div className="space-y-16 md:space-y-24">
          {projectsList.map((proj, idx) => {
            // Short names mapping for centering expansion white bar
            const shortNamesMap: Record<string, string> = {
              'proj-1': 'peanut AI',
              'proj-2': 'AI MART',
              'proj-3': '小卡健康',
              'proj-4': '小卡运营',
            };
            const currentShortName = shortNamesMap[proj.id] || 'VIEW DETAIL';

            return (
              <div
                key={proj.id}
                onClick={() => onSelectProject?.(proj.id)}
                data-cursor="view"
                className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start p-6 md:p-10 border border-white/10 rounded-3xl bg-zinc-950/40 hover:bg-zinc-900/[0.04] hover:border-[#0038FF]/20 transition-all duration-500 overflow-hidden cursor-pointer sm:hover:cursor-none"
              >
                {/* Card overlay light beam */}
                <div className="absolute inset-0 bg-radial-dark-glow opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none" />

                {/* Left Column: Case details */}
                <div className="lg:col-span-5 space-y-6 z-10">
                  
                  {/* Index and Category */}
                  <div className="flex items-center space-x-4">
                    <span className="font-mono text-zinc-700 font-black text-xl">
                      {(idx + 1).toString().padStart(2, '0')}
                    </span>
                    <span className="w-12 h-[1px] bg-zinc-800" />
                    <span className="font-mono text-[#0038FF] text-xs tracking-widest uppercase font-semibold">
                      {proj.category}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight leading-tight group-hover:text-[#0038FF] transition-colors duration-300">
                    {proj.title}
                  </h3>

                  {/* Project Description */}
                  <p className="font-sans text-xs md:text-sm text-zinc-400 leading-relaxed">
                    {proj.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {proj.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-md bg-white/5 border border-white/5 font-mono text-[9px] text-zinc-400 tracking-wider uppercase group-hover:border-zinc-800 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Row */}
                  <div className="pt-4 flex items-center space-x-6">
                    <span className="inline-flex items-center space-x-2 text-zinc-400 group-hover:text-white font-sans text-xs font-bold uppercase tracking-widest cursor-pointer group-hover:underline decoration-[#0038FF] decoration-2 underline-offset-4">
                      <span>深度分析 & 方案演示</span>
                      <ArrowUpRight className="w-4 h-4 text-[#0038FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>

                </div>

                {/* Right Column: Visual Mockup / Hero Image with custom Gray Background frame and expanding centered white bar */}
                <div className="lg:col-span-7 relative aspect-[16/10] rounded-3xl bg-zinc-900/90 p-4 md:p-6 z-10 border border-white/5 group-hover:border-[#0038FF]/10 transition-all duration-500 shadow-xl overflow-hidden">
                  
                  {/* Round corner inner container to clip zoomed image */}
                  <div className="relative w-full h-full rounded-2xl overflow-hidden bg-zinc-950">
                    {/* Image under zoom/scale effects */}
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover object-top grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-85 group-hover:scale-110 transition-all duration-700 ease-out"
                    />

                    {/* Centered expanding white bar spanning full width horizontally, opening vertically */}
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-20">
                      <div className="w-full bg-white text-black font-sans font-black text-xs md:text-sm tracking-[0.2em] uppercase py-2.5 md:py-3 flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.4)] opacity-0 scale-y-0 origin-center group-hover:opacity-100 group-hover:scale-y-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                        <span className="whitespace-nowrap flex items-center gap-2">
                          <span>{currentShortName}</span>
                          <span className="text-[#0038FF] font-sans text-xs">✦</span>
                        </span>
                      </div>
                    </div>

                    {/* HUD Status Overlay inside mockup image */}
                    <div className="absolute inset-x-6 bottom-6 p-4 rounded-xl border border-white/5 bg-black/75 backdrop-blur-md flex items-center justify-between transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 z-10">
                      <div className="space-y-0.5">
                        <span className="block font-mono text-[8px] text-[#0038FF] uppercase tracking-widest">
                          SYSTEM INTEGRITY VERIFIED
                        </span>
                        <span className="block font-sans text-[10px] text-zinc-300">
                          Case Study - Multi-Platform Design System
                        </span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[#0038FF] flex items-center justify-center text-white shadow-lg">
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
