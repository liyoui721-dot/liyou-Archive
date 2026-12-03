import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionStyle, type MotionValue } from 'motion/react';
import { ArrowDownRight, ArrowUp, ArrowUpRight } from 'lucide-react';
import { SettlingRollingWord } from './RollingWord';
import IntroSeam from './IntroSeam';
import PeakGradientCard from './vault/peak-gradient/card';
import KineticTypographyCard from './vault/kinetic-typography/card';
import CursorsOverlay from './vault/cursors/overlay';

const email = '1092180748@qq.com';
const fadeStart = 0.65;
const fadeEnd = 0.88;
const questions = [
  { name: 'name', label: '怎么称呼你？', hint: '你的姓名或品牌', type: 'text', autoComplete: 'name' },
  { name: 'email', label: '我可以用哪个邮箱回复你？', hint: 'you@example.com', type: 'email', autoComplete: 'email' },
  { name: 'message', label: '你想做一个什么样的项目？', hint: '告诉我你的想法和大致时间。', type: 'text', autoComplete: 'off' },
] as const;

function usePanelSlide(progress: MotionValue<number>, start: number): MotionStyle & { '--contact-entry': MotionValue<number> } {
  const entry = useTransform(progress, [start, start + 0.28], [1, 0], {
    ease: p => p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2,
  });
  return { '--contact-entry': entry };
}

function ClosingSignature({ progress }: { progress: MotionValue<number> }) {
  const start = 0.035;
  const [active, setActive] = useState(() => progress.get() >= start);
  useMotionValueEvent(progress, 'change', value => setActive(value >= start));
  const opacity = useTransform(progress, value => {
    const fade = Math.min(1, Math.max(0, (value - start) / (0.18 - start)));
    return fade * fade * (3 - 2 * fade);
  });
  const visibility = useTransform(progress, value => value >= start ? 'visible' : 'hidden');
  const left = useTransform(progress, [0.30, 0.56, 0.80, 0.97], ['50%', '76%', '76%', '78%']);
  const scale = useTransform(progress, [0.30, 0.56, 0.80, 0.97], [1.5, 1.33, 1.33, 0.85]);
  const top = useTransform(progress, value => {
    const dock = Math.min(1, Math.max(0, (value - 0.30) / 0.26));
    const end = Math.min(1, Math.max(0, (value - 0.80) / 0.17));
    return `calc(50% + var(--signature-mail-offset) * ${dock * (1 - end)} + ${end * 23}%)`;
  });

  return (
    <motion.div className="contact-signature" style={{ opacity, visibility, left, top, scale, x: '-50%', y: '-50%' }}>
      <KineticTypographyCard className="contact-signature-letter" active={active} />
      {active && <CursorsOverlay />}
    </motion.div>
  );
}

export default function Contact() {
  const track = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(-1);
  const [draft, setDraft] = useState({ name: '', email: '', message: '' });
  const question = questions[step];
  const reducedMotion = useReducedMotion();
  const { scrollYProgress: entryProgress } = useScroll({ target: track, offset: ['start end', 'start start'] });
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });
  const composeProgress = useTransform(scrollYProgress, [0, 0.615], [0, 1]);
  const progress = useSpring(composeProgress, { stiffness: 110, damping: 27, mass: 0.7 });

  const headlineTarget = useTransform<number, number>([entryProgress, composeProgress], ([entry, compose]) =>
    0.24 * entry + 0.76 * Math.min(compose / 0.73, 1),
  );
  // Ease both phases together so the headline keeps gliding as the cover settles.
  const headlineProgress = useSpring(headlineTarget, {
    stiffness: 116,
    damping: 23,
    mass: 0.85,
    restDelta: 0.0001,
    restSpeed: 0.001,
  });
  const headlineX = useTransform(headlineProgress, p =>
    `calc(${100 * (1 - p)}vw - ${100 * p}% - var(--contact-gutter))`,
  );
  const headlineVisibility = useTransform(scrollYProgress, value => value >= 0.58 ? 'hidden' : 'visible');
  const recipient = usePanelSlide(progress, 0.53);
  const message = usePanelSlide(progress, 0.57);
  const send = usePanelSlide(progress, 0.61);
  const composeOpacity = useTransform(scrollYProgress, value => {
    const phase = Math.min(1, Math.max(0, (value - fadeStart) / (fadeEnd - fadeStart)));
    return 1 - phase * phase * (3 - 2 * phase);
  });
  const composeVisibility = useTransform(scrollYProgress, value => value >= fadeEnd ? 'hidden' : 'visible');
  const closingProgress = useTransform(scrollYProgress, [0.85, 0.98], [0, 1]);
  const footerOpacity = useTransform(scrollYProgress, value => Math.max(0, Math.min(1, (value - 0.94) / 0.05)));
  const footerVisibility = useTransform(scrollYProgress, value => value > 0.94 ? 'visible' : 'hidden');

  useEffect(() => {
    if (step < 0) return;
    const selector = question ? '[data-contact-field]' : '[data-contact-open]';
    form.current?.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true });
  }, [step, question]);

  function proceed(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (question) {
      if (draft[question.name].trim()) setStep(step + 1);
      return;
    }
    if (step === -1) setStep(0);
  }

  function updateField(value: string) {
    if (question) setDraft(current => ({ ...current, [question.name]: value }));
  }

  const subject = encodeURIComponent(`项目合作｜${draft.name.trim()}`);
  const body = encodeURIComponent(`${draft.message.trim()}\r\n\r\n${draft.name.trim()}\r\n${draft.email.trim()}`);

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div ref={track} className="contact-track">
        <IntroSeam progress={entryProgress} />
        <div className="contact-stage">
          <motion.div className="contact-title-lane" style={reducedMotion ? undefined : { visibility: headlineVisibility }}>
            <motion.h2 id="contact-title" style={reducedMotion ? undefined : { x: headlineX }}>
              LET’S MAKE IT MOVE.
            </motion.h2>
          </motion.div>

          <motion.form ref={form} className="contact-compose" onSubmit={proceed} style={reducedMotion ? undefined : { opacity: composeOpacity, visibility: composeVisibility }}>
            <motion.a className="contact-panel contact-recipient" href={`mailto:${email}`} style={recipient}>
              <span>TO&nbsp; / &nbsp;译文</span>
              <span>{email}<ArrowUpRight size={14} aria-hidden="true" /></span>
            </motion.a>

            <motion.div className="contact-panel contact-message" style={message}>
              {step === -1 && (
                <div className="contact-intro">
                  <p className="contact-greeting">你好，我是译文。<br />聊聊你想做的项目吧。可以先告诉我你的想法和大致时间。</p>
                  <div className="contact-prompt">
                    <span>有想法想聊？</span>
                    <button type="submit" className="contact-start">开始写信 <ArrowDownRight size={14} aria-hidden="true" /></button>
                  </div>
                  <p className="contact-other">13613710373 · 微信 _70pupu · 上海 / 郑州</p>
                </div>
              )}

              {question && (
                <div key={question.name}>
                  <p className="contact-note">{step + 1} / {questions.length}</p>
                  <label className="contact-question" htmlFor="contact-field">{question.label}</label>
                  {question.name === 'message' ? (
                    <textarea id="contact-field" data-contact-field rows={4} placeholder={question.hint} required value={draft.message} onChange={e => updateField(e.target.value)} />
                  ) : (
                    <input id="contact-field" data-contact-field type={question.type} autoComplete={question.autoComplete} placeholder={question.hint} required value={draft[question.name]} onChange={e => updateField(e.target.value)} />
                  )}
                  <div className="contact-step-actions">
                    <button type="button" onClick={() => setStep(step - 1)}>上一步</button>
                    <button type="submit">{step === questions.length - 1 ? '预览草稿' : '继续'} <ArrowDownRight size={14} aria-hidden="true" /></button>
                  </div>
                </div>
              )}

              {step === questions.length && (
                <div>
                  <p className="contact-note">{draft.name} · {draft.email}</p>
                  <h3>邮件草稿已就绪。</h3>
                  <p className="contact-draft">{draft.message}</p>
                  <button type="button" className="contact-start" onClick={() => setStep(step - 1)}>修改留言</button>
                </div>
              )}
            </motion.div>

            <motion.div className="contact-panel contact-send" style={send}>
              <p>在邮件客户端中确认发送。</p>
              {step === questions.length ? (
                <a data-contact-open href={`mailto:${email}?subject=${subject}&body=${body}`}>打开草稿</a>
              ) : (
                <button type="button" disabled>打开草稿</button>
              )}
            </motion.div>
          </motion.form>

          <PeakGradientCard closingProgress={closingProgress} />

          <div className="contact-closing" role="img" aria-label="Design for tomorrow. ©2026">
            <div aria-hidden="true">
              <SettlingRollingWord word="DESIGN" progress={closingProgress} letterStagger={0.032} />
            </div>
            <div aria-hidden="true">
              <SettlingRollingWord word="FOR TOMORROW." progress={closingProgress} baseDelay={0.23} letterStagger={0.025} />
            </div>
            <div aria-hidden="true">
              <SettlingRollingWord word="©2026" progress={closingProgress} baseDelay={0.56} letterStagger={0.04} />
            </div>
          </div>

          <ClosingSignature progress={scrollYProgress} />

          <motion.footer className="contact-end" style={reducedMotion ? undefined : { opacity: footerOpacity, visibility: footerVisibility }}>
            <div className="max-w-[1700px] mx-auto px-6 md:px-12 w-full py-4 sm:py-5 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-zinc-600 text-xs font-mono">
              <span>© 2026 YIWEN.DESIGN ALL RIGHTS RESERVED.</span>

              <button
                onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })}
                className="mt-6 sm:mt-0 flex items-center space-x-2 text-zinc-500 hover:text-accent-light transition-colors duration-300 group focus:outline-none"
              >
                <span>返回页面顶部</span>
                <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </motion.footer>
        </div>
      </div>


    </section>
  );
}
