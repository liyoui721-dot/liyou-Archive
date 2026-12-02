// Peak Gradient (https://design.how/vault/peak-gradient), adapted for the page boundary.
import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react';
import { PeakGradient } from './gradient';

function atPageBottom() {
  const page = document.scrollingElement;
  return !!page && page.scrollHeight - page.clientHeight - page.scrollTop <= 2;
}

function canScrollDown(target: EventTarget | null) {
  if (!(target instanceof Element)) return false;
  const field = target.closest('textarea, .contact-draft');
  return !!field && field.scrollHeight - field.clientHeight - field.scrollTop > 1;
}

export default function PeakGradientCard({ closingProgress }: { closingProgress: MotionValue<number> }) {
  const reducedMotion = useReducedMotion();
  const stretch = useMotionValue(0);
  const scaleY = useSpring(stretch, { stiffness: 230, damping: 28, mass: 0.8, restDelta: 0.001 });
  const visibility = useTransform(scaleY, scale => scale > 0.003 ? 'visible' : 'hidden');

  useEffect(() => {
    if (reducedMotion) return;

    let distance = 0;
    let wheelRelease = 0;
    let lastTouchY: number | undefined;
    let touchPulling = false;

    function canReveal() {
      return atPageBottom() || closingProgress.get() >= 0.995;
    }

    function update(delta: number) {
      distance = Math.max(0, Math.min(590, distance + delta));
      stretch.set(distance > 0 ? 1 - 0.9 * Math.exp(-distance / 96) : 0);
    }

    function release() {
      window.clearTimeout(wheelRelease);
      distance = 0;
      stretch.set(0);
    }

    function onWheel(event: WheelEvent) {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey ||
          Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

      if (event.deltaY < 0 || !canReveal()) {
        release();
        return;
      }

      if (canScrollDown(event.target)) return;
      if (atPageBottom() && event.cancelable) event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      update(event.deltaY * unit);
      window.clearTimeout(wheelRelease);
      wheelRelease = window.setTimeout(release, 155);
    }

    function onTouchStart(event: TouchEvent) {
      release();
      touchPulling = false;
      lastTouchY = event.touches.length === 1 ? event.touches[0].clientY : undefined;
    }

    function onTouchMove(event: TouchEvent) {
      if (lastTouchY === undefined || event.touches.length !== 1) return;
      const y = event.touches[0].clientY;
      const delta = lastTouchY - y;
      lastTouchY = y;

      if (!canReveal() || canScrollDown(event.target) || (!touchPulling && delta <= 0)) return;
      if (atPageBottom() && event.cancelable) event.preventDefault();
      update(delta);
      touchPulling = distance > 0;
    }

    function onTouchEnd() {
      lastTouchY = undefined;
      touchPulling = false;
      release();
    }

    function onScroll() {
      if (!canReveal()) release();
    }

    window.addEventListener('wheel', onWheel, { capture: true, passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchcancel', onTouchEnd);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('blur', onTouchEnd);

    return () => {
      window.removeEventListener('wheel', onWheel, true);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('blur', onTouchEnd);
      release();
    };
  }, [closingProgress, reducedMotion, stretch]);

  if (reducedMotion) return null;

  return (
    <motion.div className="contact-gradient" aria-hidden="true" style={{ scaleY, visibility }}>
      <PeakGradient shown />
    </motion.div>
  );
}
