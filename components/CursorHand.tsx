import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CursorHand: React.FC = () => {
  const [isClicking, setIsClicking] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 20, stiffness: 300, mass: 0.2 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.tagName === 'INPUT' ||
        target.closest('button') || 
        target.closest('a') ||
        target.closest('.interactive-target');
        
      if (isInteractive) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ 
        x, 
        y,
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 9999,
        pointerEvents: 'none',
        marginTop: isHovering ? 0 : -10, 
        marginLeft: isHovering ? -10 : -10,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="hidden md:block"
    >
      <motion.div
        animate={{
          scale: isClicking ? 0.9 : isHovering ? 1.1 : 1,
          rotate: isHovering ? -15 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        <svg
          width="90"
          height="90"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-2xl filter"
        >
          {/* ZOMBIE HAND */}
          <g>
            {/* Outline/Base */}
            <path
                d="M30 40 C30 25, 45 15, 55 25 C60 30, 58 40, 58 40 L58 60 C58 60, 65 50, 75 55 C85 60, 80 75, 75 80 L65 90 C55 100, 35 100, 25 90 C15 80, 20 60, 20 60 L20 50 Z"
                fill="#65A30D" 
                stroke="black"
                strokeWidth="4"
                strokeLinejoin="round"
            />
            {/* Thumb */}
            <path
                d="M30 50 C20 50, 10 60, 15 70"
                stroke="black"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
            />
            {/* Thumb Fill */}
            <path d="M30 50 C20 50, 10 60, 15 70 L25 75 Z" fill="#65A30D" />

            {/* Nails (Red/Orange tips) */}
            <path d="M50 20 L55 25 L48 28 Z" fill="#C2410C" stroke="black" strokeWidth="1" />
            <path d="M75 55 L80 60 L72 62 Z" fill="#C2410C" stroke="black" strokeWidth="1" />
            <path d="M12 68 L15 70 L18 65 Z" fill="#C2410C" stroke="black" strokeWidth="1" />

            {/* Stitches / Scars */}
            <path d="M35 80 L45 80" stroke="black" strokeWidth="2" />
            <path d="M38 77 L38 83" stroke="black" strokeWidth="2" />
            <path d="M42 77 L42 83" stroke="black" strokeWidth="2" />
            
            {/* Green Veins */}
            <path d="M35 30 Q40 20 50 28" stroke="#365314" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
            <path d="M40 50 Q50 60 45 70" stroke="#365314" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>

            {/* Pointing Finger (Only visible on hover) */}
            {isHovering && (
                <g>
                    <path d="M45 25 L45 5 C45 -5, 60 -5, 60 5 L60 25" fill="#65A30D" stroke="black" strokeWidth="4" />
                    <path d="M48 2 L57 2 L52 8 Z" fill="#C2410C" stroke="black" strokeWidth="1" />
                </g>
            )}
          </g>
        </svg>
      </motion.div>
    </motion.div>
  );
};

export default CursorHand;