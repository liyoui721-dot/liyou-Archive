import { ArrowUpRight } from 'lucide-react';
import ProjectImage from './ProjectImage';
import IntroSeam from './IntroSeam';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

interface GalleryProject {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
}

interface ProjectsProps {
  onSelectProject?: (id: string) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'start start'] });

  const projectsList: GalleryProject[] = [
    {
      id: 'proj-1',
      title: '哔哩哔哩花生AI音色业务UIUX设计/高级MG动画生产库',
      category: 'AI 视觉设计 / 动效生成开发 / Prompt 调优',
      description: '改版花生 AI 的音色体验，并建立包含 400+ 套模板的 AI 动效生产库。',
      image: new URL('../assets/images/peanut-gallery.webp', import.meta.url).href,
    },
    {
      id: 'proj-2',
      title: '2345AI MART APP&王牌智剪UI改版设计',
      category: 'UI/UX 体验设计 / 品牌视觉升级 / 0-1 新品孵化',
      description: '为 AI Mart 建立品牌视觉与组件体系，并迭代王牌智剪等产品的核心界面。',
      image: new URL('../assets/images/aimart-gallery.webp', import.meta.url).href,
    },
    {
      id: 'proj-3',
      title: '小卡健康APP改版重设计&IP设计',
      category: '移动端体验改版 / IP 形象手绘设计 / 场景动效重塑',
      description: '重整健康记录与会员路径，并为小卡健康设计品牌 IP「卡噗」。',
      image: new URL('../assets/images/xiaoka-gallery.webp', import.meta.url).href,
    },
    {
      id: 'proj-4',
      title: '小卡健康运营设计',
      category: '游戏化运营活动 / 品牌 IP 深度联动 / 商业增长转化',
      description: '以小卡鸭为向导，把日常健康任务做成可集卡兑奖的「集星环游记」。',
      image: new URL('../assets/images/activity-gallery.webp', import.meta.url).href,
    }
  ];

  return (
    <section ref={sectionRef} id="projects" className="work-gallery" aria-labelledby="works-title">
      <IntroSeam progress={scrollYProgress} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-16 border-b border-white/10 mb-16">
        <div className="lg:col-span-8">
          <div className="flex items-center space-x-2 text-accent font-mono text-xs tracking-widest uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
            <span>02 // PORTFOLIO CASE STUDIES</span>
          </div>
          <h2 id="works-title" className="font-display font-black text-4xl md:text-7xl text-white tracking-tighter uppercase leading-none">
            FEATURED WORKS
          </h2>
        </div>
        <div className="lg:col-span-4 lg:pt-8">
          <p className="font-sans text-xs text-zinc-500 uppercase tracking-widest leading-relaxed">
            剔除模板化的平庸设计，本作品集仅呈现融入了 AI 自动化提效、底层算法思维、手绘插画 IP 和多链路商业思考的标杆案例。
          </p>
        </div>
      </div>

      <div className="work-gallery-grid">
        {projectsList.map((project) => <ProjectCard key={project.id} project={project} onSelectProject={onSelectProject} />)}
      </div>
    </section>
  );
}


function ProjectCard({ project, onSelectProject }: ProjectsProps & { project: GalleryProject }) {
  const cardSlot = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: cardSlot, offset: ['start end', 'end start'] });
  const visibleProgress = useTransform(scrollYProgress, (progress) => {
    const card = cardSlot.current;
    if (!card) return progress;

    // Use the pinned card's visible position during the Motion Lab cover.
    const { top, height } = card.getBoundingClientRect();
    const viewport = window.innerHeight;
    return Math.max(0, Math.min(1, (viewport - top) / (viewport + height)));
  });
  const easedProgress = useSpring(visibleProgress, { stiffness: 140, damping: 28, mass: .5 });
  const cardY = useTransform(easedProgress, [0, 1], ['10%', '-10%']);
  const photoY = useTransform(easedProgress, [0, 1], ['-2%', '2%']);

  return (
    <article ref={cardSlot} className="work-gallery-item">
      <motion.div className="work-gallery-card" style={reducedMotion ? undefined : { y: cardY }}>
        <button
          type="button"
          className="work-gallery-cover"
          data-cursor="view"
          aria-label={`查看案例：${project.title}`}
          onClick={() => onSelectProject?.(project.id)}
        >
          <ProjectImage source={project.image} offset={reducedMotion ? undefined : photoY} />
          <span className="work-gallery-action" aria-hidden="true">VIEW <ArrowUpRight size={15} /></span>
        </button>
        <div className="work-gallery-caption">
          <p className="work-gallery-category">{project.category}</p>
          <h3>{project.title}</h3>
          <p className="work-gallery-description">{project.description}</p>
        </div>
      </motion.div>
    </article>
  );
}
