import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  
  const scale = useMotionValue(1);
  const opacity = useMotionValue(1);
  const bgOpacity = useMotionValue(0);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const updateHoverState = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = target && (
        window.getComputedStyle(target).cursor === 'pointer' || 
        target.tagName.toLowerCase() === 'a' || 
        target.tagName.toLowerCase() === 'button'
      );
      
      if (isClickable) {
        scale.set(1.5);
        opacity.set(0);
        bgOpacity.set(0.1);
      } else {
        scale.set(1);
        opacity.set(1);
        bgOpacity.set(0);
      }
    };

    window.addEventListener('mousemove', updatePosition, { passive: true });
    window.addEventListener('mouseover', updateHoverState, { passive: true });

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', updateHoverState);
    };
  }, [cursorX, cursorY, scale, opacity, bgOpacity]);

  return (
    <>
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          opacity: opacity,
          translateX: "-50%",
          translateY: "-50%"
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0 }}
        className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[100] mix-blend-difference hidden md:block"
      />
      <motion.div
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          scale: scale,
          backgroundColor: bgOpacity,
          translateX: "-50%",
          translateY: "-50%"
        }}
        className="fixed top-0 left-0 w-10 h-10 border border-primary/50 bg-[rgba(254,188,17,var(--bg-opacity))] rounded-full pointer-events-none z-[99] hidden md:block backdrop-invert-0"
      />
    </>
  );
}
