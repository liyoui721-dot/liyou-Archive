import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  comment: string;
  name: string;
  role: string;
  avatar: string;
}

interface UserFeedbackProps {
  projectId: string;
}

export default function UserFeedback({ projectId }: UserFeedbackProps) {
  // Select 6 tailored premium reviews per project for a dense, high-impact social proof wall
  const feedbackData: Record<string, Testimonial[]> = {
    'proj-1': [
      {
        id: 'f-1-1',
        comment: '“基于 Claude API 调优出的排版限制器完美解决了 AI 视频渲染容易溢出折行的问题。极速交付了 150 套 MG 原生动画模板，极大地缩减了人工作业流程！”',
        name: '陈总 (Director of Product)',
        role: '哔哩哔哩 Peanut AI 视觉总监 // Visual Director',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-1-2',
        comment: '“在 H5 代码底层完美融入胡克定律与极坐标，高保真微动效的物理质感无可挑剔，前所未有地提升了 AI 视频生成的视觉拟真度。”',
        name: '张宇 (Mako Zhang)',
        role: '首席动效架构师 // Lead Motion Architect',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-1-3',
        comment: '“归纳整理的 4 份高精度代码约束白皮书直接帮助我们底层团队重构了渲染内核，解决了极多文本偏振和叠排缺陷，太给力了！”',
        name: '许工 (Tech Lead)',
        role: '视频生成系统资深研究员 // Senior Platform Engineer',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-1-4',
        comment: '“通过 Verlet 积分让百万级渲染粒子在极小算力下跑满 60 帧，微秒级的阻尼调优让人体工学过渡极其舒适，无可置疑的前端实力。”',
        name: '董明亮 (Liang Dong)',
        role: '前端性能工程专家 // Performance Lead',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-1-5',
        comment: '“这一代花生 AI 的视觉动效可以说是目前行业内的天花板级别。完美的弹簧曲线交互与极具高级感的自适应布局深得用户喜爱！”',
        name: '周宇航 (Yuhang Zhou)',
        role: 'AI 视频商业化产品经理 // Product Manager',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-1-6',
        comment: '“系统化归纳并攻克了 AI 生成视频中长期存在的排版变形与视觉抖动缺陷，是一次艺术与前端算法的极高水准融合。”',
        name: '梁曼依 (Manyi Liang)',
        role: '多模态视觉实验室专家 // Creative Technologist',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
      }
    ],
    'proj-2': [
      {
        id: 'f-2-1',
        comment: '“超拟光电卡牌的暗黑极客质感极其硬核！组件排版细节饱满且井然有序，完全颠覆了我对传统 AI 产品的视觉预期。”',
        name: '陆鸣 (Mika Lu)',
        role: '资深前端研发专家 // Senior Tech Lead',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-2-2',
        comment: '“0-1 品牌规范和原子级组件库极度完善，Figma Tokens 映射简直是开发者的救星，视觉还原度直逼 100%！”',
        name: '陈子璇 (Zixuan Chen)',
        role: '移动应用视觉创意总监 // Creative Director',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-2-3',
        comment: '“千万级日活产品的改版极为考验设计功底。他将原本繁杂的交互提炼重塑，让我们的代码通过率和开发对接效率倍增！”',
        name: '张伟 (William Zhang)',
        role: '2345 移动端研发负责人 // Tech Lead',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-2-4',
        comment: '“对细节的把控令人叹服。3D 微拟物图标配合微妙的动效，赋予了 AI Mart App 无与伦比的高阶产品生命力。”',
        name: '林舒晴 (Sherry Lin)',
        role: 'AI Mart 独立产品经理 // Product Manager',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-2-5',
        comment: '“在极客调性与大众可用性之间找到了完美平衡，界面高对比度与降噪排版让 AI 工具的认知负荷降到最低。”',
        name: '周浩然 (Howard Zhou)',
        role: '先锋交互研究员 // UX Researcher',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-2-6',
        comment: '“设计系统不仅是视觉图稿，更是逻辑代码的延伸。这套超拟光电卡牌规范已经成为我们团队的核心设计标准。”',
        name: '郭嘉豪 (Leo Guo)',
        role: '资深 UI 设计专家 // Senior UI Architect',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
      }
    ],
    'proj-3': [
      {
        id: 'f-3-1',
        comment: '“卡噗鸭 IP 形象太治愈了！每次记录打卡看到它在滑板和冲浪，热量焦虑和记录数据的枯燥感瞬间一扫而空。”',
        name: '林舒晴 (Sherry Lin)',
        role: '小卡健康深度体验用户 // Power User',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-3-2',
        comment: '“付费墙和核心仪表盘重构后，页面视觉降噪 50%，会员转化链路极度清晰，付费跳转率直接暴涨 38%！”',
        name: '邓总 (Director of Operations)',
        role: '小卡健康商业化运营负责人 // COO',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-3-3',
        comment: '“将 IP 鸭手绘场景与健康打卡场景完美整合，构建了一个极具情感张力的留存漏斗，是非常典范的重构！”',
        name: '郭嘉豪 (Leo Guo)',
        role: '资深交互设计专家 // UX Specialist',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-3-4',
        comment: '“手势滑块搭配拟真圆弧仪表盘，操作的物理回弹感极佳。轻量级的 UI 规范让原本庞杂的应用重获新生。”',
        name: '陈子璇 (Zixuan Chen)',
        role: '视觉创意总监 // Art Director',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-3-5',
        comment: '“用设计驱动增长的绝佳案例。把情绪价值拉满的 IP 形象植入打卡流程，极大提升了用户每日自然留存率。”',
        name: '周浩然 (Howard Zhou)',
        role: '数字化增长顾问 // Growth Consultant',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-3-6',
        comment: '“从手绘插画到向量化打卡动效，卡噗鸭系统的延展性令人惊叹，成功塑造了品牌不可替代的情感壁垒。”',
        name: '陆鸣 (Mika Lu)',
        role: '先锋产品体验师 // UX Evangelist',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
      }
    ],
    'proj-4': [
      {
        id: 'f-4-1',
        comment: '“集星环游记活动上线后，每日健康任务完成率暴增 45%！小卡鸭宇航员的星际探索世界观把日常打卡变得像玩游戏一样令人上瘾。”',
        name: '张婷 (Tina Zhang)',
        role: '小卡健康用户增长总监 // Head of Growth',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-4-2',
        comment: '“星辰卡牌抽取动效和集卡赢手表的奖励链路设计极为丝滑，不仅大幅拉升了日活，还带动会员转化率提升 32%！”',
        name: '邓总 (Director of Operations)',
        role: '小卡健康商业化运营负责人 // COO',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-4-3',
        comment: '“将轻断食、饮食记录等相对高门槛的健康功能与能量瓶获取强绑定，核心功能渗透率达到了历史新高，运营策略与视觉完美共振。”',
        name: '林舒晴 (Sherry Lin)',
        role: '资深活动运营专家 // Senior Campaign Lead',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-4-4',
        comment: '“开卡与宇宙星云的视觉质感非常惊艳，小卡鸭 IP 衍生出的宇航员形象深受用户喜爱，社群自发晒卡分享量翻了数倍。”',
        name: '陈子璇 (Zixuan Chen)',
        role: '品牌视觉总监 // Art Director',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        id: 'f-4-5',
        comment: '“游戏化任务漏斗设计逻辑严密，从每日低频习惯到高频互动的转化非常自然，堪称健康类 App 运营活动的标杆之作。”',
        name: '周浩然 (Howard Zhou)',
        role: '游戏化机制研究顾问 // Gamification Consultant',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
      }
    ]
  };

  const testimonials = (feedbackData[projectId] || []).slice(0, 5);

  // If the project doesn't have feedback data, do not render this section
  if (!testimonials || testimonials.length === 0) return null;

  // Custom positioning configuration for 5 cards to ensure perfect spacing and alternate layouts
  const positions = [
    { left: '6%', right: 'auto', top: '7%' },
    { left: 'auto', right: '8%', top: '23%' },
    { left: '10%', right: 'auto', top: '39%' },
    { left: 'auto', right: '12%', top: '55%' },
    { left: '8%', right: 'auto', top: '71%' }
  ];

  return (
    <section 
      id="user-feedback" 
      className="relative w-full h-[250vh] bg-black border-t border-b border-white/10"
    >
      {/* 1. Sticky Backdrop Layer containing the Marquee & Outline Button */}
      {/* Set pointer-events-none so mouse scroll & hovers go straight to the scrolling cards layer */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden z-0 pointer-events-none">
        
        {/* Giant Heavy Marquee Scrolling Left-to-Right */}
        <div className="w-full flex whitespace-nowrap overflow-hidden select-none mb-10">
          <motion.div
            className="flex text-[15vw] font-sans font-black text-white leading-none uppercase tracking-tighter"
            animate={{ x: ['-50%', '0%'] }}
            transition={{
              ease: 'linear',
              duration: 25,
              repeat: Infinity,
            }}
          >
            {/* Duplicated strings for a seamless infinite loop scrolling left-to-right */}
            <span className="flex items-center">
              USER RESEARCH <span className="mx-8 text-[#0038FF]">✦</span>
              USER RESEARCH <span className="mx-8 text-[#0038FF]">✦</span>
              USER RESEARCH <span className="mx-8 text-[#0038FF]">✦</span>
              USER RESEARCH <span className="mx-8 text-[#0038FF]">✦</span>
            </span>
            <span className="flex items-center">
              USER RESEARCH <span className="mx-8 text-[#0038FF]">✦</span>
              USER RESEARCH <span className="mx-8 text-[#0038FF]">✦</span>
              USER RESEARCH <span className="mx-8 text-[#0038FF]">✦</span>
              USER RESEARCH <span className="mx-8 text-[#0038FF]">✦</span>
            </span>
          </motion.div>
        </div>

        {/* Outline Button: "用户反馈" in thick rounded-full bordered style */}
        <div className="pointer-events-auto mt-4">
          <div 
            className="px-14 py-5 rounded-full border-[3px] border-white bg-black hover:bg-white hover:text-black text-white font-sans font-bold text-lg md:text-2xl tracking-[0.3em] uppercase transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.12)] select-none text-center"
            style={{ 
              fontFamily: "'Alibaba PuHuiTi', 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif",
              fontWeight: 900
            }}
          >
            用户反馈
          </div>
        </div>

      </div>

      {/* 2. Overlapping Cards Layer */}
      <div className="absolute inset-0 z-10 w-full h-full pointer-events-none">
        {testimonials.map((item, idx) => {
          const pos = positions[idx] || positions[0];

          return (
            <div 
              key={item.id}
              className="absolute pointer-events-auto max-w-[330px] md:max-w-[480px] w-full"
              style={{
                left: pos.left,
                right: pos.right,
                top: pos.top,
              }}
            >
              <motion.div 
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', damping: 20, stiffness: 150 }}
                className="p-6 md:p-9 min-h-[200px] md:min-h-[260px] flex flex-col justify-between rounded-[32px] border-2 border-white/10 bg-zinc-950/95 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Quote className="w-7 h-7 md:w-9 md:h-9 text-[#0038FF]" />
                    <span className="font-mono text-[10px] md:text-xs text-zinc-500">VERIFIED REVIEW // 0{idx + 1}</span>
                  </div>
                  <p className="font-sans text-sm md:text-lg font-black text-zinc-100 leading-relaxed tracking-tight">
                    {item.comment}
                  </p>
                </div>
                <div className="flex items-center space-x-4 pt-5 border-t border-white/10">
                  <img 
                    src={item.avatar} 
                    alt={item.name} 
                    className="w-11 h-11 md:w-16 md:h-16 rounded-full object-cover border-2 border-[#0038FF]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="space-y-1">
                    <h4 className="font-sans text-xs md:text-base font-bold text-white leading-tight">{item.name}</h4>
                    <p className="font-mono text-[8px] md:text-[10px] text-zinc-400 tracking-wider uppercase">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
