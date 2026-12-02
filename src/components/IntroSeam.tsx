import { useEffect, useRef } from 'react';
import { useReducedMotion, type MotionValue } from 'motion/react';

const width = 1000;
const segments = 32;
const cosine = Array.from({ length: segments + 1 }, (_, i) =>
  Math.cos(Math.PI * (i / segments - 0.5)),
);

export default function IntroSeam({ progress, color = 'black' }: {
  progress: MotionValue<number>;
  color?: 'black' | 'white';
}) {
  const edge = useRef<SVGPathElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const path = edge.current;
    if (reducedMotion || !path) return;

    let frame = 0;
    let previousTime = 0;
    let easedProgress = progress.get();
    let displayedProgress = easedProgress;
    let bend = 0;

    function update(time: number) {
      const target = progress.get();
      const dt = previousTime ? Math.min((time - previousTime) / 1000, 1 / 30) : 1 / 60;
      previousTime = time;

      // The scene mixer in Alche drives a cosine edge with the signed lag between two progress values.
      easedProgress += (target - easedProgress) * Math.min(1, dt * 15);
      const lag = easedProgress - displayedProgress;
      const blend = 1 - Math.pow(0.5, dt * 60);
      displayedProgress += lag * blend;
      bend += (lag - bend) * blend;

      const settled = Math.abs(target - displayedProgress) + Math.abs(bend) < 0.0001;
      const base = settled ? 0 : 32 * Math.tanh((target - displayedProgress) * 5);
      const amplitude = settled ? 0 : 54 * Math.tanh(bend * 36);
      const points = cosine.map((weight, i) => {
        const y = base + amplitude * weight;
        return `${i * width / segments},${y.toFixed(2)}`;
      });
      path?.setAttribute('d', `M ${points.join(' L ')} L 1000,128 L 0,128 Z`);

      frame = settled ? 0 : requestAnimationFrame(update);
      if (settled) previousTime = 0;
    }

    const unsubscribe = progress.on('change', () => {
      if (!frame) frame = requestAnimationFrame(update);
    });
    return () => {
      unsubscribe();
      cancelAnimationFrame(frame);
    };
  }, [reducedMotion, progress]);

  if (reducedMotion) return null;

  return (
    <svg
      aria-hidden="true"
      className="intro-seam"
      viewBox="0 -128 1000 256"
      preserveAspectRatio="none"
    >
      <path ref={edge} d="M 0,0 H 1000 V 128 H 0 Z" fill={color} />
    </svg>
  );
}
