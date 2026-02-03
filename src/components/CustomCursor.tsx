import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, type Variants } from 'framer-motion';

export default function CustomCursor() {
  const [cursorVariant, setCursorVariant] = useState<'default' | 'hover'>('default');
  
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotSpringConfig = { damping: 30, stiffness: 700, mass: 0.5 };
  const dotX = useSpring(mouseX, dotSpringConfig);
  const dotY = useSpring(mouseY, dotSpringConfig);

  const ringSpringConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const ringX = useSpring(mouseX, ringSpringConfig);
  const ringY = useSpring(mouseY, ringSpringConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.getAttribute('role') === 'button';

      setCursorVariant(isInteractive ? 'hover' : 'default');
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  if (typeof window !== 'undefined' && window.matchMedia && !window.matchMedia('(hover: hover)').matches) {
    return null;
  }

  const ringVariants: Variants = {
    default: {
      height: 32,
      width: 32,
      backgroundColor: "rgba(255, 255, 255, 0)",
      borderWidth: "1.5px",
      borderColor: "#0F172A", // Dark navy for visibility on light bg
    },
    hover: {
      height: 80,
      width: 80,
      backgroundColor: "rgba(255, 255, 255, 1)", // Pure white for mix-blend-difference
      borderWidth: "0px",
      borderColor: "rgba(255, 255, 255, 0)",
    }
  };

  const dotVariants: Variants = {
    default: {
      scale: 1,
      backgroundColor: "#D4AF37", // Gold
    },
    hover: {
      scale: 0, // Hide dot on hover to let the inverted ring be the focus
      backgroundColor: "#D4AF37",
    }
  };

  return (
    <>
      {/* Inverting Follower Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998] mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        variants={ringVariants}
        animate={cursorVariant}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 30,
          mass: 0.8
        }}
      />

      {/* Center Precision Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999]"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        variants={dotVariants}
        animate={cursorVariant}
      />
    </>
  );
}
