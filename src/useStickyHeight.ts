import { useEffect, type RefObject } from 'react';

export function useStickyHeight(ref: RefObject<HTMLElement | null>, enabled = true) {
  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) return;

    const update = () => element.style.setProperty('--sticky-height', `${element.offsetHeight}px`);
    const observer = new ResizeObserver(update);
    update();
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, enabled]);
}
