// Cursors (https://design.how/vault/cursors), adapted to the closing signature.
import { useEffect, useRef } from 'react';
import { FlyingCursors } from './engine';
import { CURSORS } from './params';
import { prefersReducedMotion, usePause } from './runtime/use-pause';

export default function CursorsOverlay() {
  const layer = useRef<HTMLSpanElement>(null);
  const engine = useRef<FlyingCursors | null>(null);
  const running = usePause(layer, visible => visible ? engine.current?.start() : engine.current?.stop());

  useEffect(() => {
    const overlay = layer.current;
    const signature = overlay?.parentElement;
    const stage = signature?.closest<HTMLElement>('.contact-stage');
    if (!overlay || !signature || !stage) return;

    const cursors = new FlyingCursors(signature, overlay, CURSORS, stage);
    engine.current = cursors;
    if (prefersReducedMotion()) cursors.renderStill();
    else if (running.current) cursors.start();

    return () => {
      cursors.destroy();
      engine.current = null;
    };
  }, [running]);

  return <span ref={layer} className="contact-signature-cursors" aria-hidden="true" />;
}
