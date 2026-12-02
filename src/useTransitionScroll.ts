import { useEffect } from 'react';
import { useReducedMotion } from 'motion/react';

const transitionIds = ['experience', 'project-preview', 'projects'];
const snapZone = 0.13;

export function useTransitionScroll(enabled: boolean) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!enabled || reducedMotion) return;

    let frame = 0;
    let snapTimer = 0;
    let previousTime = 0;
    let displayed = window.scrollY;
    let target = displayed;
    let snap: { from: number; started: number } | null = null;

    function animate(time: number) {
      if (Math.abs(displayed - window.scrollY) > 2) {
        cancel();
        return;
      }
      const dt = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 1 / 60;
      previousTime = time;

      if (snap) {
        const progress = Math.min(1, Math.max(0, (time - snap.started) / 460));
        displayed = target + (snap.from - target) * (1 - progress) ** 4;
      } else {
        // Lenis's default wheel interpolation is exponential damping at 0.1 × 60.
        displayed += (target - displayed) * (1 - Math.exp(-6 * dt));
      }

      const settled = Math.abs(target - displayed) < 0.5;
      if (settled) displayed = target;
      window.scrollTo({ top: displayed, behavior: 'instant' });
      frame = settled ? 0 : requestAnimationFrame(animate);
      if (settled) {
        previousTime = 0;
        snap = null;
      }
    }

    function cancel() {
      cancelAnimationFrame(frame);
      window.clearTimeout(snapTimer);
      frame = 0;
      previousTime = 0;
      snap = null;
    }

    function handleWheel(event: WheelEvent) {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey ||
          !event.deltaY || Math.abs(event.deltaX) >= Math.abs(event.deltaY) || !event.cancelable) return;

      const current = window.scrollY;
      const viewport = window.innerHeight;
      const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport : 1;
      const delta = event.deltaY * multiplier;
      const continues = frame && !snap && (target - current) * delta > 0;
      const from = continues ? target : current;
      const range = transitionIds
        .map(id => {
          const section = document.getElementById(id);
          // The white directory is sticky, so its wrapper gives us its normal-flow position.
          const anchor = id === 'project-preview' ? section?.parentElement : section;
          return anchor ? Math.round(anchor.getBoundingClientRect().top + current) : null;
        })
        .find(end => end !== null && Math.max(current, from + delta) > end - viewport + 1 &&
          Math.min(current, from + delta) < end - 1);

      const contactTrack = range == null && window.matchMedia('(min-width: 1025px) and (min-height: 661px)').matches
        ? document.querySelector('.contact-track')
        : null;
      const contactBounds = contactTrack?.getBoundingClientRect();
      const inContact = contactBounds && contactBounds.top < viewport && contactBounds.bottom > 0;
      const textScroller = event.target instanceof Element && event.target.closest('textarea, .contact-draft');
      const scrollingText = textScroller && textScroller.scrollHeight > textScroller.clientHeight &&
        (delta < 0 ? textScroller.scrollTop > 0 : textScroller.scrollTop + textScroller.clientHeight < textScroller.scrollHeight - 1);

      if (range == null && (!inContact || scrollingText)) {
        cancel();
        return;
      }

      event.preventDefault();
      window.clearTimeout(snapTimer);
      if (!frame || snap) displayed = current;
      snap = null;

      const maxScroll = document.documentElement.scrollHeight - viewport;
      if (range == null) {
        // Cappen uses the default Lenis desktop wheel multiplier and line normalization.
        const wheelDelta = event.deltaMode === 1 ? event.deltaY * (100 / 6) : delta;
        target = Math.min(maxScroll, Math.max(0, Math.round(from + wheelDelta)));
        if (!frame) frame = requestAnimationFrame(animate);
        return;
      }

      const start = range - viewport;
      const progress = Math.min(1, Math.max(0, (current - start) / viewport));
      const boost = 1 + 0.48 * Math.sin(progress * Math.PI) ** 2;
      target = Math.min(maxScroll, Math.max(0, from + delta * boost));
      if (!frame) frame = requestAnimationFrame(animate);

      const endpoint = delta > 0 ? range : start;
      if (target > start && target < range && Math.abs(endpoint - target) < viewport * snapZone) {
        snapTimer = window.setTimeout(() => {
          if (Math.abs(displayed - window.scrollY) > 2) return;
          snap = { from: window.scrollY, started: performance.now() };
          target = Math.max(0, endpoint);
          if (!frame) frame = requestAnimationFrame(animate);
        }, 140);
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('pointerdown', cancel);
    window.addEventListener('keydown', cancel);
    window.addEventListener('hashchange', cancel);
    window.addEventListener('resize', cancel);
    return () => {
      cancel();
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('pointerdown', cancel);
      window.removeEventListener('keydown', cancel);
      window.removeEventListener('hashchange', cancel);
      window.removeEventListener('resize', cancel);
    };
  }, [enabled, reducedMotion]);
}
