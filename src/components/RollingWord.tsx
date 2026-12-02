import { cubicBezier, motion, useTransform, type MotionValue } from 'motion/react';

const rollEase: [number, number, number, number] = [0.16, 1, 0.3, 1];
const easeScrollRoll = cubicBezier(...rollEase);
const flipDuration = 1.35;
const flipStart = { rotateX: -92, y: '65%', z: -50 };
const flipEnd = { rotateX: 0, y: '0%', z: 0 };
const trailSamples = [
  { lag: 0.045, strength: 0.24 },
  { lag: 0.086, strength: 0.12 },
];

function ScrollLetter({ progress, start, character }: { progress: MotionValue<number>; start: number; character: string }) {
  const range = [start, start + 0.28];
  const rotateX = useTransform(progress, range, [-92, 0], { ease: easeScrollRoll });
  const y = useTransform(progress, range, ['65%', '0%'], { ease: easeScrollRoll });
  const opacity = useTransform(progress, [start, start + 0.08], [0, 1]);

  return (
    <motion.span className="scroll-roll-letter" style={{ rotateX, y, opacity }}>
      {character === ' ' ? '\u00a0' : character}
    </motion.span>
  );
}

// Helper component for 3D floor-flipping letters (Flat on ground -> Stand up vertical)
export default function RollingWord({
  word,
  play = true,
  baseDelay = 0,
  letterStagger = 0.05,
  startIndex = 0,
  progress,
  violetTrail = false,
}: {
  word: string;
  play?: boolean;
  baseDelay?: number;
  letterStagger?: number;
  startIndex?: number;
  progress?: MotionValue<number>;
  violetTrail?: boolean;
}) {
  return (
    <span
      className="inline-flex py-1 overflow-visible"
      style={{
        perspective: '800px',
        perspectiveOrigin: '50% 85%',
        transformStyle: 'preserve-3d'
      }}
    >
      {word.split('').map((char, index) => {
        const delay = baseDelay + (startIndex + index) * letterStagger;
        const character = char === ' ' ? '\u00a0' : char;
        return (
          <span
            key={index}
            className="inline-block relative overflow-visible"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {progress ? (
              <ScrollLetter progress={progress} start={delay} character={char} />
            ) : (
              <>
                {violetTrail && trailSamples.map(({ lag, strength }) => (
                  <motion.span
                    key={lag}
                    aria-hidden="true"
                    className="hero-letter-trail pointer-events-none absolute inset-0 text-accent"
                    initial={{ ...flipStart, opacity: 0 }}
                    animate={play ? { ...flipEnd, opacity: [0, strength, strength * 0.45, 0] } : undefined}
                    transition={{
                      duration: flipDuration,
                      ease: rollEase,
                      delay: delay + lag,
                      opacity: { duration: 0.55, delay: delay + lag, times: [0, 0.18, 0.52, 1] },
                    }}
                    style={{ transformOrigin: '50% 100%', backfaceVisibility: 'hidden' }}
                  >
                    {character}
                  </motion.span>
                ))}
                <motion.span
                  initial={{ ...flipStart, opacity: 0, filter: 'brightness(0.3)' }}
                  animate={play ? { ...flipEnd, opacity: 1, filter: 'brightness(1)' } : undefined}
                  transition={{ duration: flipDuration, ease: rollEase, delay }}
                  style={{
                    transformOrigin: '50% 100%',
                    display: 'inline-block',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                    willChange: 'transform, opacity, filter',
                  }}
                >
                  {character}
                </motion.span>
              </>
            )}
          </span>
        );
      })}
    </span>
  );
}
