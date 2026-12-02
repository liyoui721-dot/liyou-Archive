// Rush type (https://design.how/vault/rush-type), card.tsx.
// FIXED. Change the VARIABLE values in params instead (WORDS, SY_PEAK, SX_PEAK, REST_S, SHUTTER_K, SAMPLES, ORBIT_YAW, ORBIT_PITCH, CRT_GAIN, HOLD_STRENGTH, FONT_VAR).
'use client';

import './fonts.css';
import {useEffect, useRef} from 'react';
import {useIsPresent} from 'motion/react';
import {prefersReducedMotion, usePause} from './runtime/use-pause';
import {RushType} from './engine';
import {FONT_VAR, FONT_WEIGHT, WORDS} from './params';

export default function RushTypeCard({className, onComplete}: {className?: string; onComplete: () => void}) {
  const box = useRef<HTMLDivElement>(null);
  const engine = useRef<RushType | null>(null);
  const isPresent = useIsPresent();
  const running = usePause(box, run => (run ? engine.current?.start() : engine.current?.stop()));

  useEffect(() => {
    const host = box.current;
    if (!host) return;
    let cancelled = false;
    const raf = requestAnimationFrame(() => {
      if (cancelled) return;
      const next = new RushType(host, onComplete);
      engine.current = next;
      if (!next.ok) { onComplete(); return; }
      next.renderStill();
      if (!prefersReducedMotion() && running.current) next.start();
      const probe = document.createElement('span');
      probe.style.cssText = `position:absolute;visibility:hidden;font-family:${FONT_VAR}`;
      probe.textContent = 'Ag';
      document.body.appendChild(probe);
      const family = getComputedStyle(probe).fontFamily.split(',')[0].replace(/["']/g, '').trim();
      probe.remove();
      document.fonts?.load?.(`${FONT_WEIGHT} 1em "${family}"`).then(() => { if (!cancelled) engine.current?.refreshFont(); }, () => {});
    });

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onPreferenceChange = () => { if (motionPreference.matches) onComplete(); };
    motionPreference.addEventListener('change', onPreferenceChange);
    host.addEventListener('webglcontextlost', onComplete, true);

    let timer = 0;
    const onResize = () => { window.clearTimeout(timer); timer = window.setTimeout(() => engine.current?.onResize(), 120); };
    window.addEventListener('resize', onResize);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      motionPreference.removeEventListener('change', onPreferenceChange);
      host.removeEventListener('webglcontextlost', onComplete, true);
      window.removeEventListener('resize', onResize);
      window.clearTimeout(timer);
      engine.current?.destroy();
      engine.current = null;
    };
  }, [onComplete, running]);

  useEffect(() => {
    if (!isPresent) engine.current?.stop();
  }, [isPresent]);

  return <div
    ref={box}
    role="img"
    aria-label={WORDS.join(' ')}
    className={className}
    style={{backgroundColor: '#fff', touchAction: 'pan-y'}}
  />;
}
