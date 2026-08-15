import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, ArrowUp, ArrowUpRight } from 'lucide-react';
import RollingButton from './RollingButton';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#030305] relative overflow-hidden flex flex-col justify-between min-h-screen">
      {/* Dynamic top ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#0038FF]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1700px] mx-auto px-6 md:px-12 w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left column: Let's Connect */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-[#3B82F6] font-mono text-[10px] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0038FF]"></span>
              <span>05 / COOPERATION</span>
            </div>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-white tracking-tighter">
              启动下一代<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-blue-200">
                交互创意设计
              </span>
            </h2>
          </div>

          <p className="font-sans text-xs md:text-sm text-zinc-500 leading-relaxed max-w-sm">
            欢迎各种 H5 创意开发、品牌动效设计、前沿 AI 视觉协作、前端视觉模块重构或团队长期顾问合作。我将在收到信息后的 12 小时内给您最专业的答复。
          </p>

          <div className="space-y-4 pt-6">
            <div className="flex items-center space-x-4 text-zinc-400 hover:text-white transition-colors duration-300">
              <Mail className="w-4 h-4 text-[#3B82F6]" />
              <span className="font-sans text-sm">1092180748@qq.com</span>
            </div>
            <div className="flex items-center space-x-4 text-zinc-400 hover:text-white transition-colors duration-300">
              <Phone className="w-4 h-4 text-[#3B82F6]" />
              <span className="font-sans text-sm">13613710373 (微信: _70pupu)</span>
            </div>
            <div className="flex items-center space-x-4 text-zinc-400 hover:text-white transition-colors duration-300">
              <MapPin className="w-4 h-4 text-[#3B82F6]" />
              <span className="font-sans text-sm">中国 · 上海 / 杨浦 / 郑州</span>
            </div>
          </div>
        </div>

        {/* Right column: Interactive form */}
        <div className="lg:col-span-7 bg-[#08080c]/50 border border-white/5 p-8 md:p-12 rounded-3xl backdrop-blur-md relative">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                  您的姓名 / BRAND NAME
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="例：易文"
                  className="w-full bg-zinc-900/30 border border-white/5 focus:border-[#0038FF] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors duration-300"
                />
              </div>

              <div className="space-y-2">
                <label className="block font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                  联系邮箱 / EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="例：brand@design.com"
                  className="w-full bg-zinc-900/30 border border-white/5 focus:border-[#0038FF] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors duration-300"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                合作计划详情 / WORK DESCRIPTION
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="在此描述您的创意项目、期待的动效形式或具体的交付时间周期..."
                className="w-full bg-zinc-900/30 border border-white/5 focus:border-[#0038FF] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors duration-300 resize-none"
              />
            </div>

            <div className="flex justify-start">
              <RollingButton
                type="submit"
                variant="primary"
                className="!rounded-full"
                icon={<Send className="w-3.5 h-3.5" />}
              >
                {submitted ? "SENT SUCCESSFUL" : "SEND MESSAGE"}
              </RollingButton>
            </div>
          </form>
        </div>
      </div>

      {/* Footer copyright & scroll to top */}
      <div className="max-w-[1700px] mx-auto px-6 md:px-12 w-full mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-zinc-600 text-xs font-mono">
        <div className="flex flex-col sm:flex-row sm:space-x-8 space-y-2 sm:space-y-0 text-center sm:text-left">
          <span>© 2026 YIWEN.DESIGN ALL RIGHTS RESERVED.</span>
          <span className="text-zinc-700">|</span>
          <span className="hover:text-[#3B82F6] transition-colors duration-300 flex items-center justify-center space-x-1 cursor-pointer">
            <span>哔哩哔哩创作合作计划</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
        
        <button
          onClick={scrollToTop}
          className="mt-6 sm:mt-0 flex items-center space-x-2 text-zinc-500 hover:text-[#3B82F6] transition-colors duration-300 group focus:outline-none"
        >
          <span>返回页面顶部</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>

      {/* Giant Brutalist ©2026 Typography Footprint */}
      <div className="w-full overflow-hidden flex justify-center items-end leading-none select-none pointer-events-none opacity-100 pt-12 pb-0">
        <motion.div 
          initial={{ y: "80%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{
            duration: 1.6,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="font-display font-black tracking-tighter text-white uppercase text-center block will-change-transform"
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
    </section>
  );
}
