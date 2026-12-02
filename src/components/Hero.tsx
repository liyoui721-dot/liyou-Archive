import { useCallback, useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import RollingNavLink from './RollingNavLink';
import HeroInkTrail from './HeroInkTrail';
import RollingWord from './RollingWord';
import RushTypeCard from './vault/rush-type/card';

let openingHandled = false;

export default function Hero() {
  const [cookieAccepted, setCookieAccepted] = useState(false);
  const [opening, setOpening] = useState(() =>
    !openingHandled && window.scrollY < 24 &&
    ['', '#home'].includes(window.location.hash) &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const reducedMotion = useReducedMotion();
  const finishOpening = useCallback(() => setOpening(false), []);

  useEffect(() => {
    openingHandled = true;
    if (!opening) return;

    const onScroll = () => { if (window.scrollY >= 24) finishOpening(); };
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') finishOpening(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    const fallback = window.setTimeout(finishOpening, 6500);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [finishOpening, opening]);

  // Staggered right text items
  const rightTextPills = [
    { type: 'mono', content: <><span className="text-zinc-400">&gt;</span><span className="font-semibold">AI Experience Designer</span></> },
    { type: 'sans', content: 'Crafting meaningful interactions' },
    { type: 'sans', content: 'between humans and' },
    { type: 'sans', content: 'intelligence.' }
  ];

  return (
    <div id="home" className="relative w-full min-h-screen bg-white text-black font-sans flex flex-col justify-between select-none overflow-hidden pt-0">
      <AnimatePresence>
        {opening && (
          <motion.div className="hero-rush" exit={{ opacity: 0 }} transition={{ duration: 0.32, ease: 'easeOut' }}>
            <RushTypeCard className="hero-rush-canvas" onComplete={finishOpening} />
            <button type="button" className="hero-rush-skip" onClick={finishOpening}>跳过开场 <ArrowDown size={14} /></button>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="contents" inert={opening}>
      {!opening && <HeroInkTrail />}
      
      {/* --- HEADER TOP BAR --- */}
      <motion.div 
        initial={{ y: -60, opacity: 0 }}
        animate={opening ? undefined : { y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
        className="relative z-20 w-full border-b border-black/15 bg-white py-3.5"
      >
        <div className="max-w-[1750px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Brand Name */}
          <div className="flex flex-col md:flex-row md:items-baseline md:space-x-4 origin-left scale-[1.1] sm:scale-[1.2] transform my-0.5">
            <span className="font-black text-2xl md:text-3xl tracking-tight uppercase text-black font-display font-extrabold">
              YIWEN
            </span>
            <span className="text-[10px] md:text-xs font-mono tracking-widest text-black/60 uppercase font-medium">
              AI EXPERIENCE DESIGNER
            </span>
          </div>

          {/* Navigation Items with Radio Indicator Circles */}
          <div className="hidden lg:flex items-center space-x-8">
            <RollingNavLink href="#experience" label="ABOUT" />
            <RollingNavLink href="#projects" label="WORKS" />
            <RollingNavLink href="#lab" label="LAB" />
            <RollingNavLink href="#contact" label="CONTACT" />
          </div>

          {/* Mobile indicator */}
          <div className="lg:hidden text-xs font-mono tracking-widest text-black/70 uppercase">
            2026 PORTFOLIO
          </div>
        </div>
      </motion.div>

      {/* --- MAIN HERO COVER AREA --- */}
      <div className="relative flex-1 w-full max-w-[1750px] mx-auto px-4 md:px-12 flex flex-col justify-center items-start my-auto py-8 sm:py-12">
        
        {/* RIGHT SIDE TEXT BLOCK - Starts rolling when Row 3 is halfway (~1.05s) */}
        <div className="absolute right-6 md:right-16 top-2 md:top-6 z-20 text-right pointer-events-none max-w-[260px] md:max-w-[320px] origin-top-right scale-[0.67]">
          <div className="flex flex-col items-end space-y-1 font-sans">
            {rightTextPills.map((pill, idx) => (
              <div key={idx} className="overflow-hidden py-0.5" style={{ perspective: '600px', transformStyle: 'preserve-3d' }}>
                <motion.div
                  initial={{ y: '120%', rotateX: -85, opacity: 0, z: -30 }}
                  animate={opening ? undefined : { y: '0%', rotateX: 0, opacity: 1, z: 0 }}
                  transition={{ 
                    duration: 1.0, 
                    ease: [0.16, 1, 0.3, 1], 
                    delay: 1.05 + idx * 0.1 
                  }}
                  style={{ transformOrigin: '50% 100% -20px' }}
                  className={
                    pill.type === 'mono'
                      ? "bg-black text-white px-3.5 py-1.5 text-[14px] md:text-[17px] font-mono tracking-wide flex items-center space-x-2 rounded-xs shadow-md"
                      : "bg-black text-white px-3.5 py-1.5 text-[14px] md:text-[17px] font-sans tracking-tight shadow-md"
                  }
                >
                  {pill.content}
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* GIANT TYPOGRAPHY COVER LINES (Letter-by-Letter 3D Barrel Roll) */}
        <div className="w-full flex flex-col space-y-0 font-black text-black tracking-tighter uppercase font-display select-none leading-[0.82] py-2 translate-x-[80px]">
          {/* ROW 1: DESIGNING */}
          <div className="w-full flex justify-start items-center text-[9.6vw] sm:text-[9.3vw] md:text-[8.5vw] lg:text-[7.8vw] xl:text-[146px]">
            <RollingWord play={!opening} violetTrail={!reducedMotion} word="DESIGNING" baseDelay={0.15} letterStagger={0.06} />
          </div>

          {/* ROW 2: INTELLIGENCE - Starts when ROW 1 is halfway (~0.45s) */}
          <div className="w-full flex justify-start items-center pl-[1vw] md:pl-[2.5vw] text-[9.6vw] sm:text-[9.3vw] md:text-[8.5vw] lg:text-[7.8vw] xl:text-[146px] mt-[8px] sm:mt-[14px]">
            <RollingWord play={!opening} violetTrail={!reducedMotion} word="INTELLIGENCE" baseDelay={0.45} letterStagger={0.055} />
          </div>

          {/* ROW 3: FOR EXPERIENCE - Starts when ROW 2 is halfway (~0.80s) */}
          <div className="w-full flex items-start justify-start whitespace-nowrap gap-x-[1.2vw] md:gap-x-[1.8vw] text-[9.6vw] sm:text-[9.3vw] md:text-[8.5vw] lg:text-[7.8vw] xl:text-[146px] mt-[8px] sm:mt-[14px]">
            <RollingWord play={!opening} violetTrail={!reducedMotion} word="FOR" baseDelay={0.80} letterStagger={0.05} startIndex={0} />
            <RollingWord play={!opening} violetTrail={!reducedMotion} word="EXPERIENCE" baseDelay={0.80} letterStagger={0.05} startIndex={3} />
          </div>
        </div>

      </div>

      {/* --- BOTTOM DECORATIVE MULTI-LEVEL RHYTHMIC LINE FRAME --- */}
      {/* Starts growing from bottom at 1.1s (when ROW 3 is halfway) */}
      <div className="relative z-20 w-full bg-white flex flex-col pointer-events-none mt-auto">
        {/* Level 1: Ultra Thin Top Line (1px) */}
        <motion.div 
          initial={{ scaleY: 0 }}
          animate={opening ? undefined : { scaleY: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 1.42 }}
          style={{ transformOrigin: 'bottom' }}
          className="w-full h-[1px] bg-black" 
        />
        
        {/* White Gap 1 */}
        <div className="w-full h-3 sm:h-4 md:h-5 bg-white" />
        
        {/* Level 2: Thin Line (2px) */}
        <motion.div 
          initial={{ scaleY: 0 }}
          animate={opening ? undefined : { scaleY: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 1.34 }}
          style={{ transformOrigin: 'bottom' }}
          className="w-full h-[2px] bg-black" 
        />
        
        {/* White Gap 2 */}
        <div className="w-full h-2 sm:h-3 md:h-4 bg-white" />
        
        {/* Level 3: Medium Line (5px) */}
        <motion.div 
          initial={{ scaleY: 0 }}
          animate={opening ? undefined : { scaleY: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 1.25 }}
          style={{ transformOrigin: 'bottom' }}
          className="w-full h-[4px] sm:h-[5px] bg-black" 
        />
        
        {/* White Gap 3 */}
        <div className="w-full h-1.5 sm:h-2 md:h-2.5 bg-white" />
        
        {/* Level 4: Thick Line (10px) */}
        <motion.div 
          initial={{ scaleY: 0 }}
          animate={opening ? undefined : { scaleY: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 1.16 }}
          style={{ transformOrigin: 'bottom' }}
          className="w-full h-[8px] sm:h-[10px] md:h-[12px] bg-black" 
        />

        {/* White Gap 4 */}
        <div className="w-full h-1 sm:h-1.5 md:h-2 bg-white" />
        
        {/* Bottom Solid Black Block */}
        <motion.div 
          initial={{ scaleY: 0 }}
          animate={opening ? undefined : { scaleY: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 1.08 }}
          style={{ transformOrigin: 'bottom' }}
          className="w-full h-[65px] sm:h-[85px] md:h-[105px] bg-black relative flex items-center justify-between px-6 md:px-12 text-xs font-mono tracking-widest uppercase font-semibold text-white/80"
        >
          {/* Inner Content with smooth fade in */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={opening ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.35 }}
            className="w-full flex items-center justify-between"
          >
            {/* Left Label */}
            <div className="flex items-center space-x-3">
              <span className="w-2.5 h-2.5 bg-accent rounded-full animate-ping" />
              <span className="text-white text-xs sm:text-sm tracking-widest">KINETIC MOTION LAB</span>
            </div>

            {/* Center Floating Cookie Pill Badge */}
            {!cookieAccepted && (
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto hidden sm:flex items-center space-x-2 bg-black border border-white/20 text-white px-4 py-2 rounded-lg text-xs shadow-2xl">
                <span className="font-puhuiti" style={{ fontFamily: '"Alibaba PuHuiTi", "Alibaba PuHuiTi 3.0", "AlibabaPuHuiTi", "PingFang SC", "Microsoft YaHei", sans-serif' }}>这里记录我对AI、设计与体验的持续探索 ✦</span>
                <button 
                  onClick={() => setCookieAccepted(true)}
                  className="ml-2 bg-white text-black font-bold px-2.5 py-0.5 rounded text-[11px] hover:bg-accent-strong hover:text-white transition-colors cursor-pointer"
                >
                  OK
                </button>
              </div>
            )}

            {/* Right Scroll Indicator */}
            <a href="#projects" className="pointer-events-auto flex items-center space-x-2 text-white hover:text-accent transition-colors">
              <span className="text-xs sm:text-sm">SCROLL DOWN TO REVEAL</span>
              <ArrowDown className="w-4 h-4 text-accent animate-bounce" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      </div>
    </div>
  );
}
