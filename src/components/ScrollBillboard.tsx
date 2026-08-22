import { useRef, useEffect, useState } from 'react';

interface ScrollBillboardProps {
  projectId: string;
}

export default function ScrollBillboard({ projectId }: ScrollBillboardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const start = rect.top - windowHeight;
      const end = rect.bottom;
      const total = end - start;
      
      if (total > 0) {
        const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (rect.height + windowHeight)));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const word1Text = projectId === 'proj-1'
    ? "Peanut AI."
    : projectId === 'proj-2'
    ? "Pick Pixel."
    : projectId === 'proj-4'
    ? "Campaign Deck."
    : "Page Design.";
  const word2Text = "Starter";

  const word1Chars = word1Text.split("");
  const word2Chars = word2Text.split("");

  // Subtle scroll-driven parallax movement to keep it active and tactile
  const parallaxX = -15 + scrollProgress * 30; // shifts gently to the right as you scroll

  return (
    <section
      ref={containerRef}
      className="relative w-full pt-16 md:pt-24 pb-0 bg-[#020204] border-t border-white/10 overflow-hidden flex flex-col justify-center select-none"
    >
      {/* Dynamic backdrop ambient glowing points */}
      <div 
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#0038FF]/[0.05] rounded-full blur-[100px] pointer-events-none transition-transform duration-300 ease-out"
        style={{ transform: `translate(${scrollProgress * 40}px, ${scrollProgress * -20}px)` }}
      />
      <div 
        className="absolute top-1/3 right-1/4 -translate-y-1/2 w-96 h-96 bg-zinc-500/[0.03] rounded-full blur-[100px] pointer-events-none transition-transform duration-300 ease-out"
        style={{ transform: `translate(${scrollProgress * -40}px, ${scrollProgress * 20}px)` }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full text-left relative z-10 mb-8 md:mb-12">
        {/* The large staggered rolling letter block - single-row height */}
        <div 
          style={{ 
            transform: `translateX(${parallaxX}px)`,
          }}
          className="relative w-full h-[14vw] min-h-[90px] sm:min-h-[120px] md:min-h-[160px] transition-transform duration-100 ease-out overflow-visible"
        >
          {/* Word 1: Pick Pixel. / Page Design. */}
          <h2 className="absolute inset-y-0 left-0 flex flex-wrap items-center text-[11vw] sm:text-[12vw] md:text-[13vw] font-sans font-black tracking-tighter text-white select-none leading-none overflow-visible">
            {word1Chars.map((char, index) => {
              // Calculate staggered delay from left to right (0.04s per letter)
              const delay = index * 0.04;

              if (char === ' ') {
                return <span key={index} className="inline-block w-[0.22em]">&nbsp;</span>;
              }

              return (
                <span key={index} className="inline-flex items-center overflow-hidden py-4 -my-4 h-[1.15em] relative leading-none">
                  <span
                    className="inline-block text-white"
                    style={{
                      animation: 'rollWord1 8s cubic-bezier(0.76, 0, 0.24, 1) infinite',
                      animationDelay: `${delay}s`,
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                  >
                    {char}
                  </span>
                </span>
              );
            })}
          </h2>

          {/* Word 2: Starter */}
          <h2 className="absolute inset-y-0 left-0 flex flex-wrap items-center text-[11vw] sm:text-[12vw] md:text-[13vw] font-sans font-black tracking-tighter text-white select-none leading-none overflow-visible">
            {word2Chars.map((char, index) => {
              // Calculate staggered delay from left to right (0.04s per letter)
              const delay = index * 0.04;

              if (char === ' ') {
                return <span key={index} className="inline-block w-[0.22em]">&nbsp;</span>;
              }

              return (
                <span key={index} className="inline-flex items-center overflow-hidden py-4 -my-4 h-[1.15em] relative leading-none">
                  <span
                    className="inline-block text-white"
                    style={{
                      animation: 'rollWord2 8s cubic-bezier(0.76, 0, 0.24, 1) infinite',
                      animationDelay: `${delay}s`,
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                  >
                    {char}
                  </span>
                </span>
              );
            })}
          </h2>
        </div>
      </div>

      {/* Decorative white bar at the bottom with Page design and Starter, styled like image 4 */}
      <div className="w-full bg-white text-black py-4 px-6 md:px-12 flex justify-between items-center font-sans text-xs md:text-sm font-bold tracking-wider uppercase border-t border-black relative z-20">
        <div>{projectId === 'proj-1' ? 'Bilibili Peanut' : 'Page Design'}</div>
        <div className="hidden sm:block opacity-40">Creative Lab</div>
        <div className="hidden md:block opacity-40">{projectId === 'proj-1' ? 'Prompt System' : 'Interactive Deck'}</div>
        <div>Starter</div>
      </div>

      {/* Flawless Keyframes for high-performance GPU letter rolling */}
      <style>{`
        @keyframes rollWord1 {
          0%, 42% {
            transform: translateY(0);
            opacity: 1;
          }
          48% {
            transform: translateY(-112%);
            opacity: 0;
          }
          50% {
            transform: translateY(112%);
            opacity: 0;
          }
          92% {
            transform: translateY(112%);
            opacity: 0;
          }
          98%, 100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes rollWord2 {
          0%, 42% {
            transform: translateY(112%);
            opacity: 0;
          }
          48% {
            transform: translateY(0);
            opacity: 1;
          }
          92% {
            transform: translateY(0);
            opacity: 1;
          }
          98% {
            transform: translateY(-112%);
            opacity: 0;
          }
          99.9% {
            transform: translateY(112%);
            opacity: 0;
          }
          100% {
            transform: translateY(112%);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
