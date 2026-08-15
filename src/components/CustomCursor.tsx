import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState<'default' | 'view' | 'none'>('default');
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // High quality spring configuration for a fluid trailing effect
  const springConfig = { damping: 30, stiffness: 350, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Check if device supports touch to disable custom cursor safely
    const hasTouch = window.matchMedia('(pointer: coarse)').matches;
    setIsTouchDevice(hasTouch);
    if (hasTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const cursorAttr = target.closest('[data-cursor]')?.getAttribute('data-cursor');
      if (cursorAttr === 'view') {
        setCursorType('view');
      } else if (cursorAttr === 'none') {
        setCursorType('none');
      } else if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('cursor-pointer')
      ) {
        setCursorType('default');
      } else {
        setCursorType('default');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY, isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[99999] flex items-center justify-center -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      style={{
        x: cursorX,
        y: cursorY,
        willChange: 'transform',
      }}
    >
      <motion.div
        animate={{
          width: cursorType === 'none' ? 0 : cursorType === 'view' ? 84 : 16,
          height: cursorType === 'none' ? 0 : cursorType === 'view' ? 34 : 16,
          opacity: cursorType === 'none' ? 0 : 1,
          borderRadius: cursorType === 'none' ? '0px' : cursorType === 'view' ? '17px' : '8px',
          backgroundColor: '#ffffff',
          border: '0px solid transparent',
          boxShadow: 'none',
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 350,
          mass: 0.5,
        }}
        className="flex items-center justify-center overflow-hidden"
        style={{
          outline: 'none',
          border: 'none',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        {cursorType === 'view' ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="w-full h-full flex items-center justify-center bg-transparent"
          >
            <span 
              className="font-sans text-[13px] tracking-wider select-none leading-none"
              style={{ fontWeight: 950, color: '#000000' }}
            >
              VIEW
            </span>
          </motion.div>
        ) : null}
      </motion.div>
    </motion.div>
  );
}


