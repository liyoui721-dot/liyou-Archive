import { motion } from 'motion/react';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';

interface ProjectDetailFooterProps {
  onBack: () => void;
}

export default function ProjectDetailFooter({ onBack }: ProjectDetailFooterProps) {
  const pillarTags = [
    { label: 'Independent', zh: '独立主导' },
    { label: 'Overview', zh: '全景视角' },
    { label: 'Multidisciplinary', zh: '跨界全栈' },
    { label: 'Focused', zh: '极致专注' },
  ];

  const buttonLabel = 'BACK TO WORKS';
  const chars = buttonLabel.split('');

  return (
    <footer className="w-full bg-black text-white pt-16 pb-0 relative overflow-hidden border-t border-white/10 select-none">
      {/* 1. Top 4-Column High-Contrast Bar matching reference design */}
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 bg-white text-black font-sans font-black text-sm md:text-base tracking-tight rounded-sm overflow-hidden shadow-2xl">
          {pillarTags.map((item, idx) => (
            <div
              key={idx}
              className={`py-3.5 px-6 text-center border-zinc-200 flex flex-col items-center justify-center ${
                idx !== 0 ? 'border-l' : ''
              } ${idx >= 2 ? 'border-t md:border-t-0' : ''}`}
            >
              <span className="font-extrabold uppercase tracking-wider">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Centered Statement & BACK TO WORKS Capsule Button */}
      <div className="max-w-4xl mx-auto px-6 text-center space-y-8 mb-24">
        <p className="font-sans text-sm md:text-lg text-zinc-300 font-normal leading-relaxed max-w-2xl mx-auto tracking-wide">
          I build expressive, performance-driven digital experiences by blending clean UI/UX design, AI generative pipelines, and native animation code to help creative teams and modern brands stand out with intention.
        </p>

        {/* Fluid Ripple Button with Strict Under-Text Layering and Staggered Rolling Characters */}
        <div className="pt-2 flex justify-center">
          <button
            onClick={onBack}
            className="group relative inline-flex items-center space-x-3 px-10 py-4 rounded-full border-2 border-white bg-black overflow-hidden font-display font-black text-xs md:text-sm tracking-wider uppercase transition-all duration-300 ease-out shadow-[0_0_30px_rgba(255,255,255,0.12)] hover:shadow-[0_0_50px_rgba(255,255,255,0.45)] hover:scale-105 cursor-pointer"
          >
            {/* LAYER 0 (BOTTOM): Fluid Liquid Ripple strictly underneath the text */}
            <span 
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white scale-0 group-hover:scale-[24] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none z-0"
              style={{ willChange: 'transform' }}
            />

            {/* LAYER 1 (TOP): Left Arrow with Staggered Upward Roll */}
            <span className="relative z-10 overflow-hidden w-4 h-4 inline-flex items-center justify-center shrink-0 pointer-events-none">
              <ArrowLeft className="w-4 h-4 text-white stroke-[2.5] transition-transform duration-300 ease-out group-hover:-translate-y-full" />
              <ArrowLeft className="absolute inset-0 w-4 h-4 text-black stroke-[2.5] transition-transform duration-300 ease-out translate-y-full group-hover:translate-y-0" />
            </span>

            {/* LAYER 1 (TOP): Staggered Rolling Text Characters with exact YIWEN font-display */}
            <span className="relative z-10 inline-flex items-center overflow-hidden h-[1.15em] leading-none font-display font-black pointer-events-none">
              {chars.map((char, index) => (
                <span
                  key={index}
                  className="relative inline-block overflow-hidden h-[1.15em] leading-none align-middle font-display font-black"
                >
                  {/* Layer 1A: Initial White Text (rolls upwards out of view when hovering) */}
                  <span
                    className="block text-white font-display font-black transition-transform duration-300 ease-out group-hover:-translate-y-full"
                    style={{ transitionDelay: `${index * 20}ms` }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                  {/* Layer 1B: Incoming Black Text (rolls in from bottom over the expanding white fluid) */}
                  <span
                    className="absolute inset-0 block text-black font-display font-black transition-transform duration-300 ease-out translate-y-full group-hover:translate-y-0"
                    style={{ transitionDelay: `${index * 20}ms` }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                </span>
              ))}
            </span>
          </button>
        </div>
      </div>

      {/* 3. Quick Links & Networks Row */}
      <div className="max-w-[1700px] mx-auto px-6 md:px-12 mb-16 border-t border-white/10 pt-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          {/* Quick Links */}
          <div className="space-y-1">
            <span className="block font-sans font-bold text-xs text-white uppercase tracking-wider">
              Quick Links
            </span>
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 font-mono">
              <button onClick={onBack} className="hover:text-white transition-colors cursor-pointer">
                Works
              </button>
              <span>•</span>
              <a href="#experience" onClick={onBack} className="hover:text-white transition-colors">
                Experience
              </a>
              <span>•</span>
              <a href="#lab" onClick={onBack} className="hover:text-white transition-colors">
                Lab
              </a>
              <span>•</span>
              <a href="#contact" onClick={onBack} className="hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>

          {/* Networks & Social on right */}
          <div className="flex items-center space-x-6">
            <div className="space-y-1 text-left md:text-right">
              <span className="block font-sans font-bold text-xs text-white uppercase tracking-wider">
                Networks
              </span>
              <p className="text-xs text-zinc-400 font-mono">
                Bilibili, Figma, GitHub, Dribbble, Xiaohongshu
              </p>
            </div>

            <button
              onClick={onBack}
              title="Return to Works section"
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. Giant Brutalist ©2026 Typography Footprint with Scroll In-View Entrance Animation */}
      <div className="w-full overflow-hidden flex justify-center items-end leading-none select-none pointer-events-none opacity-100 pt-8 pb-2">
        <motion.div 
          initial={{ y: "100%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: false, amount: 0, margin: "100px" }}
          transition={{
            duration: 1.0,
            ease: [0.16, 1, 0.3, 1], // Smooth progressive deceleration
          }}
          className="font-display font-black tracking-tighter text-white uppercase text-center block will-change-transform drop-shadow-[0_20px_50px_rgba(255,255,255,0.05)]"
          style={{
            fontSize: 'clamp(90px, 20vw, 360px)',
            lineHeight: '0.8',
            letterSpacing: '-0.05em',
            marginBottom: '-0.03em'
          }}
        >
          ©2026
        </motion.div>
      </div>
    </footer>
  );
}
