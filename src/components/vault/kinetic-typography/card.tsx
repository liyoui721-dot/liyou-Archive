// Kinetic typography (https://design.how/vault/kinetic-typography), card.tsx.
// FIXED. Change the VARIABLE values in params instead (text, paper, ink, accent, tiles, offset, speed, spread, chroma, shade, grain, FONT_VAR).
'use client';

import './fonts.css';
import {useEffect, useRef} from 'react';
import {prefersReducedMotion, usePause} from './runtime/use-pause';
import {KineticType} from './engine';
import {DEFAULT_PARAMS, FONT_VAR, FONT_WEIGHT, type KineticParams} from './params';

export default function KineticTypographyCard({params = DEFAULT_PARAMS, className, active = true}: {params?: KineticParams; className?: string; active?: boolean}) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<KineticType | null>(null);
  const first = useRef(params);
  const running = usePause(box, run => (run && active ? engine.current?.start() : engine.current?.stop()));

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let cancelled = false;
    const probe = document.createElement('span');
    probe.style.cssText = `position:absolute;visibility:hidden;font-family:var(${FONT_VAR}), Georgia, serif`;
    document.body.appendChild(probe);
    const family = getComputedStyle(probe).fontFamily || 'Georgia, serif';
    probe.remove();

    const next = new KineticType(element, first.current, family);
    engine.current = next;
    if (next.ok) {
      next.renderStill();
      const name = family.split(',')[0].replace(/["']/g, '').trim();
      document.fonts?.load(`${FONT_WEIGHT} 64px "${name}"`).then(() => { if (!cancelled) engine.current?.refreshLetter(); }, () => {});
    }
    return () => {
      cancelled = true;
      engine.current?.destroy();
      engine.current = null;
    };
  }, [running]);

  useEffect(() => {
    if (active && running.current && !prefersReducedMotion()) engine.current?.start();
    else engine.current?.stop();
  }, [active, running]);

  useEffect(() => { engine.current?.setParams(params); }, [params]);

  return <div
    ref={box}
    role="img"
    aria-label="Y，译文的动态签名"
    className={className}
    style={{width: '100%', height: '100%', backgroundColor: params.paper}}
  >
    <canvas ref={canvas} aria-hidden="true" style={{display: 'block', width: '100%', height: '100%'}}/>
  </div>;
}
