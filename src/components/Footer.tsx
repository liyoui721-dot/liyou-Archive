import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, Copy, Check, MessageSquare, ArrowUp, Send, Heart, QrCode, X } from "lucide-react";
import { PORTFOLIO_DATA } from "../types";

export default function Footer() {
  const { personal } = PORTFOLIO_DATA;
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [showQrModal, setShowQrModal] = useState(false);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-12 z-10 bg-black overflow-hidden">
      
      {/* Decorative large light bleed at the bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-96 rounded-full bg-violet-500/5 blur-[120px] pointer-events-none z-0" />

      {/* Grid Wireframe */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="white" strokeWidth="0.5" />
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-[1700px] w-full mx-auto px-6 md:px-12 z-10 my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* LEFT COLUMN: Large call-to-action typography (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs tracking-widest text-violet-400 uppercase font-semibold">
              LET'S CO-CREATE THE FUTURE
            </span>
            <h2 className="font-sans text-5xl md:text-7xl lg:text-[85px] font-bold leading-[0.95] tracking-tighter text-white">
              设计未来的 <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 via-zinc-400 to-zinc-500">
                智能情绪美学
              </span>
            </h2>
          </div>

          <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed max-w-xl">
            渴望将极致的视觉美学、全链路的落地产品设计与高效的 AI 生态工作流引入您的团队吗？我正处于积极求职与接单状态，随时准备开展合作。
          </p>

          {/* Quick contact shortcuts */}
          <div className="flex flex-col gap-3 max-w-lg">
            {/* Phone copy card */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300 group">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Phone className="w-4 h-4 text-zinc-400" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">PHONE / 电话</span>
                  <span className="font-sans text-sm font-semibold text-white mt-0.5">{personal.phone}</span>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(personal.phone, "phone")}
                className="p-2 rounded-lg bg-white/5 hover:bg-white text-zinc-400 hover:text-black transition-all duration-300 border border-white/5"
                role="button"
                id="copy-phone-btn"
                title="Copy Phone Number"
              >
                {copiedType === "phone" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Email copy card */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300 group">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Mail className="w-4 h-4 text-zinc-400" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">EMAIL / 邮箱</span>
                  <span className="font-sans text-sm font-semibold text-white mt-0.5">{personal.email}</span>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(personal.email, "email")}
                className="p-2 rounded-lg bg-white/5 hover:bg-white text-zinc-400 hover:text-black transition-all duration-300 border border-white/5"
                role="button"
                id="copy-email-btn"
                title="Copy Email Address"
              >
                {copiedType === "email" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* WeChat copy/QR card */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300 group">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <MessageSquare className="w-4 h-4 text-zinc-400" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">WECHAT / 微信</span>
                  <span className="font-sans text-sm font-semibold text-white mt-0.5">{personal.wechat}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowQrModal(true)}
                  className="px-3.5 py-2 rounded-lg bg-violet-500/10 hover:bg-violet-500 text-violet-400 hover:text-white transition-all duration-300 border border-violet-500/10 flex items-center gap-1.5 text-[11px] font-mono uppercase font-bold"
                  role="button"
                  id="show-qr-btn"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>扫二维码</span>
                </button>
                <button
                  onClick={() => copyToClipboard(personal.wechat, "wechat")}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white text-zinc-400 hover:text-black transition-all duration-300 border border-white/5"
                  role="button"
                  id="copy-wechat-btn"
                  title="Copy WeChat ID"
                >
                  {copiedType === "wechat" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Minimal interactive letter card form (5 cols) */}
        <div className="lg:col-span-5 flex justify-end">
          <div className="relative w-full max-w-md p-8 rounded-3xl glass-panel border-white/5 flex flex-col gap-6 group/form interactive-hover">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">QUICK GREETINGS / 快速留言</span>
              <span className="font-mono text-[10px] text-green-400">● LIVE CONNECTION</span>
            </div>

            <p className="font-sans text-xs text-zinc-400 leading-relaxed">
              这里是快速联络入口。您也可以直接点击左侧卡片，复制一键添加我的微信 <strong>{personal.wechat}</strong> 或是电话 <strong>{personal.phone}</strong> 随时保持微信在线沟通！
            </p>

            {/* Micro mock letter inputs to make it beautifully editorial */}
            <div className="flex flex-col gap-4 text-xs font-mono">
              <div className="flex flex-col gap-1.5">
                <span className="text-zinc-500 text-[10px] uppercase">TO:</span>
                <div className="p-3 bg-black/40 border border-white/5 rounded-xl text-zinc-300 font-sans">
                  张译文 (Yiwen Zhang) - UI/Visual Designer
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-zinc-500 text-[10px] uppercase">COGNITIVE STATUS:</span>
                <div className="p-3 bg-black/40 border border-white/5 rounded-xl text-zinc-400 font-sans italic leading-relaxed">
                  "Let's explore patterns and dimensions together. I will respond to your email or WeChat friend request within 2 hours."
                </div>
              </div>
            </div>

            {/* Quick action: Open Mail Client */}
            <a
              href={`mailto:${personal.email}?subject=Hi Yiwen, love your portfolio!`}
              className="w-full py-4 rounded-xl bg-white text-black hover:bg-zinc-200 text-xs font-bold tracking-wider transition-all duration-500 flex items-center justify-center gap-2"
              id="send-mail-anchor"
            >
              <Send className="w-3.5 h-3.5" />
              <span>直接发送合作邮件</span>
            </a>
          </div>
        </div>

      </div>

      {/* Footer copyright, back to top */}
      <div className="max-w-[1700px] w-full mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between z-10 border-t border-white/5 pt-8 mt-16 gap-6">
        <div className="flex flex-col gap-1 text-center sm:text-left">
          <span className="font-sans font-bold text-xs text-white tracking-wider">张译文 • 个人作品集</span>
          <span className="font-mono text-[9px] text-zinc-500 tracking-widest leading-none mt-0.5">
            ©2026 YIWEN ZHANG. ALL RIGHTS RESERVED. HANDCRAFTED IN SPA REALM.
          </span>
        </div>

        <div className="flex items-center gap-6">
          <span className="font-mono text-[9px] text-zinc-500 flex items-center gap-1">
            <span>DESIGNED WITH</span>
            <Heart className="w-2.5 h-2.5 text-red-500 fill-red-500" />
            <span>& PRECISION</span>
          </span>

          <button
            onClick={scrollToTop}
            className="p-3 rounded-full border border-white/10 hover:border-white text-zinc-400 hover:text-white bg-black/40 transition-all duration-500 group"
            role="button"
            id="back-to-top-btn"
            title="Back to Top"
          >
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>
      </div>

      {/* Elegant QR Code Scanner Modal Dialog */}
      <AnimatePresence>
        {showQrModal && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
            {/* Modal backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowQrModal(false)}
            />

            {/* Modal body */}
            <motion.div
              className="relative w-full max-w-sm rounded-3xl glass-panel p-8 border-white/10 flex flex-col items-center gap-6 z-10 text-center"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
            >
              <button
                onClick={() => setShowQrModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
                role="button"
                id="close-qr-modal-btn"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">SCAN TO CONNECT</span>
                <h3 className="font-sans text-lg font-bold text-white">微信扫一扫添加好友</h3>
              </div>

              {/* Aesthetic QR Code frame mimicking Image 2 visual detail */}
              <div className="relative p-4 bg-white rounded-2xl aspect-square w-48 flex flex-col items-center justify-center border border-white/10 overflow-hidden shadow-2xl group">
                {/* Simulated high-tech scan line */}
                <motion.div 
                  className="absolute left-0 right-0 h-0.5 bg-violet-500/40"
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Simulated professional QR Graphic */}
                <div className="w-full h-full flex flex-col items-center justify-center gap-1 font-sans text-black relative z-10">
                  <QrCode className="w-32 h-32 text-black" strokeWidth={1.5} />
                  <span className="font-mono text-[9px] font-bold tracking-widest text-zinc-400">_70pupu</span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 w-full">
                <div className="p-3 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between px-4">
                  <span className="font-mono text-xs text-zinc-400">微信号: _70pupu</span>
                  <button
                    onClick={() => {
                      copyToClipboard("_70pupu", "wechat-modal");
                    }}
                    className="text-xs font-mono text-violet-400 hover:text-white transition-colors"
                    role="button"
                    id="copy-modal-wechat-btn"
                  >
                    {copiedType === "wechat-modal" ? "已复制!" : "复制微信号"}
                  </button>
                </div>
                <p className="font-sans text-xs text-zinc-500 leading-relaxed">
                  请在添加好友时注明「作品集合作」或「求职沟通」
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </footer>
  );
}
