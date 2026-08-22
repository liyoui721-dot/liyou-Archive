import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Award, ChevronRight, Cpu, Layout, Sparkles, Target, Zap } from 'lucide-react';
import { useEffect } from 'react';
import RollingButton from './RollingButton';
import UserFeedback from './UserFeedback';
import Bilibili3DRotator from './Bilibili3DRotator';
import ScrollBillboard from './ScrollBillboard';
import StackedCardsShowcase from './StackedCardsShowcase';
import ProductBackground from './ProductBackground';
import ProjectDetailFooter from './ProjectDetailFooter';

interface ProjectDetailProps {
  projectId: string;
  onBack: () => void;
}

export default function ProjectDetail({ projectId, onBack }: ProjectDetailProps) {
  // Ensure page always starts cleanly at the top when opened
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  // Project details data mapping
  const projectsData: Record<string, {
    title: string;
    subtitle: string;
    category: string;
    client: string;
    role: string;
    timeline: string;
    heroImage: string;
    description: string;
    challenge: string;
    solution: string;
    tech: string[];
    metrics: { label: string; value: string; desc: string }[];
    sections: { title: string; subtitle: string; content: string; list?: string[] }[];
  }> = {
    'proj-1': {
      title: '哔哩哔哩花生AI音色业务UIUX设计/高级MG动画生产库',
      subtitle: 'BILIBILI PEANUT AI KINETIC DESIGN SYSTEM',
      category: 'AI 视觉设计 / 动效生成开发 / Prompt 调优',
      client: '上海哔哩哔哩科技有限公司花生 AI 项目组',
      role: 'AI 视觉设计实习生 / 动效原型开发工程师',
      timeline: '2026.06 - 至今',
      heroImage: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/huasheng-peanut-fengmian.jpg',
      description: '负责花生AI的体验及视觉设计。运用 LLM 工程思维（Claude Prompt Tuning）定制与重写超过 400 套高性能 HTML 动效模板，赋能花生 AI 生成视频具备好莱坞级视觉节奏与流畅转场细节。',
      challenge: 'AI 视频算法在生成复杂的文字、插画以及精细 MG 转场动效时，极易产生排版变形、溢出、速度曲线不合人体工程学、视觉抖动等缺陷（AI Hallucinations / Render Artifacts）。如何从视觉算法提示词底层以及前端代码逻辑进行反向设计规范约束，是极具开创性的挑战。',
      solution: '开创“设计指令约束机制”（Visual Instruction Constraint Frame），在 HTML 模板框架中编写高稳定性 CSS 逻辑与 Canvas/GSAP 弹簧曲线方程式。通过针对 Claude 设计并调试 12 套高阶 Prompt 规则，使 AI 生成交互动画的代码成功率与质量表现均产生质的跨越。',
      tech: ['Claude AI API', 'GSAP Core', 'SVG Coordinates', 'HTML Canvas', 'CSS Overdrive'],
      metrics: [
        { label: '独立交付模版', value: '400+', desc: '套高品质 MG 原生交互动效模版' },
        { label: '算法代码通过率', value: '98.5%', desc: '无需二次人工修复即可供生产调用' },
        { label: 'Skill 提效', value: '70%', desc: '调优经验沉淀为 Skill 赋能业务研发' }
      ],
      sections: [
        {
          title: '01 / 基于 Claude 的大语言模型提示词调优 (Prompt Engineering)',
          subtitle: 'STRUCTURING THE AI DESIGN INSTRUCTION',
          content: '突破常规自然语言指令，采用结构化 XML/JSON 式的 CSS & JS 设计规范。将设计原则（例如：对比、负空间、对齐）量化成 AI 易于解析的硬限制规则。例如建立「绝对视口弹性限制器」，确保不管输出内容字数如何变化，容器绝不产生像素级折行或溢出。'
        },
        {
          title: '02 / GSAP 物理动力学阻尼算法应用',
          subtitle: 'PHYSICS-BASED MOTION INTERACTION',
          content: '摈弃硬性渐变，在 HTML5/Canvas 原生代码层注入 Hooke\'s Law（胡克定律）与二次惯性阻尼（Inertial Friction）方程式。使转盘、黑胶、高保真 HUD 控件的启动、运转、停滞拥有完全拟真的弹性重力质感，赋予 AI 视频前所未有的高级质感。',
          list: [
            '利用 polar coordinates（极坐标系统）解决离轴旋转卡顿与偏振缺陷',
            '通过 Verlet 积分（Verlet Integration）优化数十万交互粒子的运行帧率',
            '封装流式自适应 CSS Grid 与 Flexbox，为自研多尺度视频生成算法提供核心参考'
          ]
        },
        {
          title: '03 / 逆向缺陷归档与算法反哺规范',
          subtitle: 'BUG RECOVERY AND RE-TRAINING REFERENCE',
          content: '系统性收集并建立「AI 视觉渲染缺陷数据库 (Visual Bug Database)」，分析包括文字叠排、对比度失调、帧插值撕裂在内的核心痛点，成功归纳出 4 份高精度代码约束白皮书，作为产品与开发迭代视频渲染引擎的直接参考。'
        }
      ]
    },
    'proj-2': {
      title: '2345AI MART APP&王牌智剪UI改版设计',
      subtitle: '2345 AI MART & ACE SMART CUT UI REDESIGN',
      category: 'UI/UX 体验设计 / 品牌视觉升级 / 0-1 新品孵化',
      client: '上海二三五网络科技有限公司移动王牌产品部',
      role: 'UI 设计实习生 / 品牌主创设计师',
      timeline: '2026.03 - 2026.05',
      heroImage: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/aimart-fengmian.png',
      description: '主导 0-1 全新 AI 创新应用「AI Mart App」的品牌视觉概念设计与系统化界面设计。同时参与旗下千万级日活产品「2345天气王」及「看图王 CAD」的周期性改版，将零散交互规范化，产出完整的设计工程标准组件。',
      challenge: '「AI Mart App」作为一款面向未来极客圈层的创新产品，需要在冷启动初期迅速与市面上同质化的极简风、插画风做出差异，确立独特且极具硬核高阶质感的“高科技卡牌感”品牌个性。',
      solution: '首创“超拟光电卡牌”（Hyper-Lightweight Cards）视觉风格。利用 Figma 深度自适应组件，并手绘精雕全套微拟物化卡牌质感，使用 C4D 渲染硬核 3D 情感图标，建立全套涵盖组件库、配色系统在内的全套 0-1 UI/UX 设计资产规范。',
      tech: ['Figma AutoLayout', 'C4D Modeling', 'Brand Architecture', 'Emotional UX Design', 'CAD System'],
      metrics: [
        { label: '设计通过率提升', value: '30%', desc: '极速降低跨部门沟通成本与一次开发通过率' },
        { label: '新产品高辨识度', value: '100%', desc: '全套独创的 3D 微拟物高卡牌科技视觉调性' },
        { label: '千万日活重构组件', value: '45+', desc: '个底层控件全套规范化封装与轻量级重塑' }
      ],
      sections: [
        {
          title: '01 / 全链路品牌视觉与 Logo/情感化图标手绘研发',
          subtitle: 'BRAND IDENTITY & MASCOT ASSET PIPELINE',
          content: '从零探索「AI Mart」核心品牌主张，并将其转化为硬核高对比的卡牌风格。全套 Logo 与图标均遵循严格的黄金比例分割，通过多层透光渐变，确保产品在移动端桌面的极致辨识度与极客科技感染力。'
        },
        {
          title: '02 / Figma 组件原子化封装与一次通过率提升',
          subtitle: 'ATOMIC Figma COMPONENTS FOR DEV HANDOFF',
          content: '将「2345天气王」等复杂产品的数十个交互卡片、气象图形、图表控件拆解为原子、分子组件。使用 Figma Tokens 映射核心系统变量，实现完美无缝的设计-代码交接规范。',
          list: [
            '利用 Variant 状态机全面覆盖 Default, Hover, Focused, Disabled 状态',
            '将千万装机量级的「看图王 CAD」图纸阅读器界面，进行功能区视差解构与模块聚合',
            '工程化打包 SVG, WebP 切图资产，大幅提速研发迭代流'
          ]
        }
      ]
    },
    'proj-3': {
      title: '小卡健康APP改版重设计&IP设计',
      subtitle: 'XIAOKA HEALTH CORE REDESIGN & MASCOT KAPU DUCK SYSTEM',
      category: '移动端体验改版 / IP 形象手绘设计 / 场景动效重塑',
      client: '视觉设计项目重构与个人先锋商业提案',
      role: '全链路产品体验官 / 主插画手绘师 / UI/UX 专家',
      timeline: '2025.09 - 2026.02',
      heroImage: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/xiaokabeijing.png',
      description: '针对“小卡健康”饮食记录与健康统计中的低频、枯燥痛点，进行全周期的商业体验重组。打造拥有极强情感共鸣的 IP 鸭「卡噗 KAPU」，并重构高转化的会员付费核心漏斗。',
      challenge: '常规健康管理应用极易让用户在数天内产生审美疲劳与数据记录惰性。同时，原版本中核心变现页面（会员付费墙）层级混乱、对比度低，面临转化瓶颈。',
      solution: '创造「卡噗 KAPU」鸭 —— “健康不怕慢，噗噗有答案！”，将其深度融合于打卡、记录、成就反馈等高频交互节点。同时对仪表盘进行强横向整合，重塑付费墙漏斗，实现极佳的视觉降噪和高对比度指引。',
      tech: ['Handmade Vector Illustration', 'Mascot System', 'Conversion Funnel', 'Framer Motion', 'Interactive Dashboard'],
      metrics: [
        { label: '付费页面跳转率', value: '38%', desc: '通过视觉重构、层次降噪与强指引付费墙' },
        { label: '数据录入留存', value: '42%', desc: '凭借 IP 卡噗鸭的情感化打卡动效激励' },
        { label: '视觉层次降噪', value: '50%', desc: '隐藏无谓的系统冗余，突出今日核心宏量元素' }
      ],
      sections: [
        {
          title: '01 / 品牌 IP 「卡噗 KAPU」鸭的全套动作设计',
          subtitle: 'KAPU DUCK EMOTIONAL ANIMATION PIPELINE',
          content: '手绘并数字化渲染「卡噗 KAPU」鸭的多维度生活场景——包括慢跑、滑板、冲浪、滑雪、拳击、吃无油沙拉、冥想等。将鸭子的圆润萌感转化为用户的“减压良药”，伴随精美微动效，极大缓解了用户对卡路里统计带来的焦虑情绪。'
        },
        {
          title: '02 / 数据输入表单与核心仪表盘重组',
          subtitle: 'DASHBOARD SIMPLIFICATION AND ERGONOMIC RE-LAYOUT',
          content: '将碳水、蛋白质、脂肪等三大核心宏量营养素数据，整合为一体化的 1/2 圆弧型动态仪表盘，一键触发“随手记”。并创造了手势滑块，用触觉/视觉双重维度降低录入阻力。',
          list: [
            '重新调整付费详情的对比排版（Contrast Hierarchy），突出最具性价比套餐',
            '将卡噗鸭打造成贯穿全程的陪伴助手，大幅提升产品的长期黏性'
          ]
        }
      ]
    },
    'proj-4': {
      title: '小卡健康运营设计',
      subtitle: 'XIAOKA HEALTH GAMIFIED OPERATIONS & STARLIGHT VOYAGE',
      category: '游戏化运营活动 / 品牌 IP 深度联动 / 商业增长转化',
      client: '小卡健康运营增长中心',
      role: '主创视觉设计师 / 运营活动策划',
      timeline: '2026.03 - 2026.04',
      heroImage: 'https://cdn.jsdelivr.net/gh/liyoui721-dot/images/yunying-1.jpg',
      description: '小卡健康APP借势春季健康管理热潮，以IP“小卡鸭”为核心打造“集星环游记”游戏化运营活动，通过每日饮食、运动、轻断食等健康任务获取能量瓶抽取星辰卡牌，集齐可赢运动手表等豪礼，将枯燥的健康管理转化为一场有陪伴感、有惊喜奖励的星际探索之旅，从而提升会员转化、日活与核心功能渗透。',
      challenge: '春季健康管理窗口期短、同类产品活动同质化严重。如何打破常规打卡模式，让用户在枯燥的日常饮食与运动记录中自发参与并持续留存，同时促进高价值付费会员的转化。',
      solution: '以超级 IP「小卡鸭」为宇航员向导，设计“集星环游记”星际抽卡机制。把每日喝水、轻断食、饮食记录等健康微习惯任务与能量瓶产出深度挂钩，通过抽卡、集齐卡组兑换实体豪礼的闭环，大幅激活日活与会员订阅。',
      tech: ['Gamification UX', 'Illustration Design', 'Campaign H5', 'Conversion Funnel', 'Reward Architecture'],
      metrics: [
        { label: '活动参与日活提升', value: '45%', desc: '游戏化任务机制全面激活日常健康打卡' },
        { label: '会员充值转化率', value: '32%', desc: '通过星辰专属特权引导高意向付费订阅' },
        { label: '核心功能渗透率', value: '58%', desc: '有效带动饮食记录与轻断食工具使用率' }
      ],
      sections: [
        {
          title: '01 / “集星环游记”星际游戏化世界观与小卡鸭宇航员 IP',
          subtitle: 'STARLIGHT VOYAGE GAMIFICATION & MASCOT VISUALS',
          content: '将健康打卡包装为探索星系收集星能的旅程。定制宇航员版小卡鸭 IP 造型与多套星际探索插画，通过任务获得能量瓶，抽取专属星辰卡牌。'
        },
        {
          title: '02 / 运营活动增长漏斗与抽卡兑奖闭环',
          subtitle: 'ENGAGEMENT LOOPS & REWARD CONVERSION FUNNEL',
          content: '设计清晰的任务阶梯、抽卡动效与终极大奖激励路径，结合会员加倍获取能量瓶特权，实现日活提升与商业变现双赢。',
          list: [
            '每日健康微任务（饮食/运动/喝水）产出能量瓶',
            '集齐卡组可兑换运动手表等实体奖品',
            '会员专属特权与加速通道，极大拉升付费转化'
          ]
        }
      ]
    }
  };

  const project = projectsData[projectId] || projectsData['proj-1'];

  return (
    <div className="bg-[#050508] min-h-screen text-zinc-100 relative">
      
      {/* Decorative top gradient header */}
      <div className="absolute top-0 left-0 w-full h-[60vh] bg-gradient-to-b from-[#0038FF]/[0.04] to-transparent pointer-events-none" />

      {/* Outer container */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24 relative z-10">
        
        {/* Navigation back and header */}
        <div className="flex justify-between items-center mb-16 border-b border-white/10 pb-8">
          <button
            onClick={onBack}
            className="group flex items-center space-x-3 text-xs font-mono tracking-widest text-zinc-400 hover:text-[#0038FF] uppercase transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#0038FF] group-hover:-translate-x-1 transition-transform" />
            <span>BACK TO WORKS / 返回作品</span>
          </button>
          
          <div className="flex items-center space-x-1.5 font-mono text-[10px] text-zinc-500">
            <span>PROJECT ID // {projectId.toUpperCase()}</span>
          </div>
        </div>

        {/* Huge display typography title */}
        <div className="space-y-4 mb-16">
          <div className="flex items-center space-x-2 text-[#0038FF] font-mono text-xs tracking-widest uppercase">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>{project.category}</span>
          </div>
          <h1 className="font-display font-black text-3xl md:text-6xl text-white tracking-tighter leading-tight max-w-5xl">
            {project.title}
          </h1>
          <p className="font-mono text-zinc-500 text-xs tracking-widest uppercase">
            {project.subtitle}
          </p>
        </div>

        {/* Widescreen Hero Render / Mockup Block */}
        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-white/10 mb-20 bg-zinc-950 group">
          <div className="absolute inset-0 bg-radial-dark-glow opacity-35" />
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full h-full object-cover object-top opacity-80 group-hover:scale-[1.02] transition-transform duration-500"
          />
          
          {/* Holographic info tag inside hero image (shows only on hover) */}
          <div className="absolute bottom-8 left-8 right-8 p-6 rounded-2xl border border-white/10 bg-black/85 backdrop-blur-xl flex flex-wrap justify-between items-center gap-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out z-20 pointer-events-none group-hover:pointer-events-auto shadow-2xl">
            <div className="flex flex-wrap gap-8">
              <div>
                <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-wider mb-1">CLIENT</span>
                <span className="font-sans text-xs text-zinc-300 font-bold">{project.client}</span>
              </div>
              <div>
                <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-wider mb-1">ROLE</span>
                <span className="font-sans text-xs text-[#3B82F6] font-bold">{project.role}</span>
              </div>
              <div>
                <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-wider mb-1">TIMELINE</span>
                <span className="font-mono text-xs text-zinc-300">{project.timeline}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded bg-white/5 border border-white/5 font-mono text-[9px] text-zinc-400 uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Breakdown Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Block: Narrative sections (8 columns) */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* Context/Overview */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-white border-b border-white/5 pb-2">
                <Target className="w-4 h-4 text-[#0038FF]" />
                <h3 className="font-display font-bold text-sm tracking-widest uppercase">00 // BACKGROUND OVERVIEW</h3>
              </div>
              <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Core Challenge Card */}
            <div className="p-8 rounded-2xl border border-red-500/10 bg-red-950/[0.03] space-y-4 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/[0.02] rounded-full blur-2xl group-hover:bg-red-500/[0.04] transition-all" />
              <div className="flex items-center space-x-3 text-red-400">
                <Zap className="w-5 h-5 text-red-500" />
                <h4 className="font-display font-bold text-sm tracking-widest uppercase">THE INTRACTABLE CHALLENGE / 核心痛点挑战</h4>
              </div>
              <p className="font-sans text-xs md:text-sm text-zinc-400 leading-relaxed">
                {project.challenge}
              </p>
            </div>

            {/* Core Solution */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-white border-b border-white/5 pb-2">
                <Cpu className="w-4 h-4 text-[#0038FF]" />
                <h3 className="font-display font-bold text-sm tracking-widest uppercase">CORE SOLVING ENGINE / 核心解决方案</h3>
              </div>
              <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed">
                {project.solution}
              </p>
            </div>

            {/* Dynamic Step breakdowns */}
            <div className="space-y-12">
              {project.sections.map((sec, idx) => (
                <div key={idx} className="space-y-4 border-l-2 border-[#0038FF]/20 pl-6 relative group">
                  <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-zinc-950 border border-[#0038FF]" />
                  
                  <div className="space-y-1">
                    <span className="block font-mono text-[9px] text-[#0038FF] uppercase tracking-wider">{sec.subtitle}</span>
                    <h4 className="font-display font-black text-lg text-white group-hover:text-[#3B82F6] transition-colors">
                      {sec.title}
                    </h4>
                  </div>
                  
                  <p className="font-sans text-xs md:text-sm text-zinc-400 leading-relaxed">
                    {sec.content}
                  </p>

                  {sec.list && (
                    <ul className="space-y-2 pt-2 text-xs text-zinc-500">
                      {sec.list.map((li, lidx) => (
                        <li key={lidx} className="flex items-center space-x-2">
                          <ChevronRight className="w-3.5 h-3.5 text-[#0038FF]/70" />
                          <span>{li}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

          </div>

          {/* Right Block: Stats & High-end Telemetry specs (4 columns) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Commercial Outcomes */}
            <div className="p-6 border border-white/10 rounded-2xl bg-zinc-950/40 space-y-6">
              <div className="border-b border-white/5 pb-3">
                <span className="font-mono text-[9px] text-zinc-500 block uppercase mb-1">METRIC SPECS</span>
                <h4 className="font-display font-bold text-sm text-white uppercase">BUSINESS PERFORMANCE</h4>
              </div>
              
              <div className="space-y-8">
                {project.metrics.map((met, idx) => (
                  <div key={idx} className="space-y-1">
                    <span className="block font-mono text-[10px] text-zinc-500 uppercase tracking-widest">{met.label}</span>
                    <span className="block font-display font-black text-3xl md:text-4xl text-[#0038FF] tracking-tight text-glow-blue">
                      {met.value}
                    </span>
                    <span className="block font-sans text-[11px] text-zinc-400 leading-normal">{met.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Design Principles Panel */}
            <div className="p-6 border border-white/5 rounded-2xl bg-zinc-900/[0.05] space-y-4">
              <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
                <Layout className="w-4 h-4 text-zinc-600" />
                <span className="font-display font-bold text-xs uppercase tracking-wider text-zinc-400">DESIGN SPECIFICATION</span>
              </div>
              
              <div className="space-y-3 font-mono text-[10px] text-zinc-500 leading-relaxed">
                <div>
                  <span className="text-zinc-600 block uppercase">VISUAL GRID SYSTEM</span>
                  <span className="text-zinc-300">12-column dynamic CSS Grid, adaptive flex frames</span>
                </div>
                <div>
                  <span className="text-zinc-600 block uppercase">COLOR CONSTANTS</span>
                  <span className="text-zinc-300">#050508 (Canvas), #0038FF (Klein Blue Accent), #FFFFFF (Solid text)</span>
                </div>
                <div>
                  <span className="text-zinc-600 block uppercase">CORE INTERACTION TIME</span>
                  <span className="text-zinc-300">0.3s Elastic easing-out, 15ms staggered text rolls</span>
                </div>
                <div>
                  <span className="text-zinc-600 block uppercase">ENGINE ENCODING</span>
                  <span className="text-zinc-300">UTF-8 / Strict TypeScript strictNullChecks = true</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* If Bilibili Peanut AI project (proj-1), render the 3D rotating staircase carousel */}
        {projectId === 'proj-1' && (
          <div className="mt-28 w-full border-t border-white/10 pt-20">
            <Bilibili3DRotator />
          </div>
        )}

        {/* Back and Footer CTA */}
        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-8">
          <div className="space-y-1">
            <h4 className="font-display font-bold text-sm text-white uppercase">看过瘾了吗？</h4>
            <p className="font-sans text-xs text-zinc-500">点击下方按钮可极速回到首页，探索更多创意实验室 HTML5 交互动效代码配方。</p>
          </div>
          
          <RollingButton
            onClick={onBack}
            variant="primary"
            className="rounded-full"
            icon={<ArrowLeft className="w-4 h-4" />}
          >
            BACK TO WORKS
          </RollingButton>
        </div>

      </div>

      {/* Full-width interactive User Feedback Parquee and Floating Social Grid */}
      <UserFeedback projectId={projectId} />

      {/* Product Background Section */}
      <ProductBackground projectId={projectId} />

      {/* Dynamic 3D Cascade & Big Text Scroll Billboard */}
      <div className="w-full">
        <ScrollBillboard projectId={projectId} />
        <StackedCardsShowcase projectId={projectId} />
      </div>

      {/* High-Impact Visual Footer with 4-Column Bar, BACK TO WORKS Capsule, and Giant ©2026 Typography */}
      <ProjectDetailFooter onBack={onBack} />
    </div>
  );
}
