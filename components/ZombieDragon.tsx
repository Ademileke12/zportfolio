import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ZombieDragon: React.FC = () => {
  const [isRoaring, setIsRoaring] = useState(false);

  // Trigger the roar loop
  useEffect(() => {
    // Initial delay
    const initialTimer = setTimeout(() => setIsRoaring(true), 1000);
    
    const interval = setInterval(() => {
      setIsRoaring(true);
      setTimeout(() => setIsRoaring(false), 2500); // Fire duration
    }, 5000); // Loop frequency

    return () => {
        clearTimeout(initialTimer);
        clearInterval(interval);
    };
  }, []);

  // Generate fire particles
  const particles = Array.from({ length: 40 });

  return (
    // Responsive container size - significantly smaller than before
    <div className="absolute bottom-0 right-0 w-[280px] h-[186px] sm:w-[360px] sm:h-[240px] pointer-events-none z-20 flex items-end justify-end overflow-visible">
      {/* FIRE BREATH PARTICLES */}
      {/* Positioned relatively to the container using % to align with the SVG mouth */}
      <AnimatePresence>
        {isRoaring && (
          <div className="absolute top-[45%] right-[45%] z-30 w-0 h-0">
            {particles.map((_, i) => (
              <FireParticle key={i} delay={i * 0.02} />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* DRAGON SVG */}
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 600 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ x: 50 }}
        animate={{ 
            x: isRoaring ? -10 : 0, // Gentle lunge
            y: isRoaring ? 2 : [0, 5, 0] // Breathing
        }} 
        transition={{ 
            x: { type: "spring", stiffness: 100, damping: 10 },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
        className="drop-shadow-2xl"
      >
        {/* NECK */}
        <path 
            d="M600 400 C 500 400, 450 300, 480 200 L 580 220 C 560 300, 580 400, 600 400 Z" 
            fill="#3F6212" stroke="#111827" strokeWidth="4"
        />
        {/* Neck Scales */}
        <path d="M490 250 L 510 260 L 495 270" fill="#1A2E05" opacity="0.5" />
        <path d="M520 300 L 540 310 L 525 320" fill="#1A2E05" opacity="0.5" />
        <path d="M500 350 L 520 360 L 505 370" fill="#1A2E05" opacity="0.5" />

        {/* HEAD GROUP - Pivot Point adjusted for 600x400 viewBox */}
        <motion.g
             style={{ originX: "530px", originY: "220px" }}
             animate={{ rotate: isRoaring ? -15 : 0 }} // Tilt head back slightly more
             transition={{ duration: 0.2 }}
        >
            {/* LOWER JAW (Articulated) */}
            {/* Fixed Rotation: Negative value to rotate downwards (Counter-Clockwise) for left-facing jaw */}
            <motion.g
                style={{ originX: "500px", originY: "220px" }}
                animate={{ rotate: isRoaring ? -30 : 0 }} 
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
                <path 
                    d="M500 220 L 350 250 Q 380 280 480 260 Z" 
                    fill="#4D7C0F" stroke="#111827" strokeWidth="4"
                />
                {/* Lower Teeth */}
                <path d="M360 250 L 365 235 L 375 252" fill="#FEF3C7" stroke="#111827" strokeWidth="2" />
                <path d="M390 255 L 395 240 L 405 256" fill="#FEF3C7" stroke="#111827" strokeWidth="2" />
                
                {/* Tongue Animation */}
                <motion.path 
                    d="M450 240 Q 400 230 380 240" 
                    stroke="#7F1D1D" strokeWidth="8" strokeLinecap="round" 
                    animate={{ d: isRoaring ? "M450 240 Q 400 210 360 230" : "M450 240 Q 400 230 380 240" }}
                    transition={{ repeat: Infinity, duration: 0.2, repeatType: "reverse" }}
                />
            </motion.g>

            {/* UPPER HEAD */}
            <g>
                <path 
                    d="M550 220 L 480 150 L 320 180 Q 300 210 340 230 L 500 220 Z" 
                    fill="#65A30D" stroke="#111827" strokeWidth="4"
                />
                
                {/* Snout Details */}
                <circle cx="350" cy="190" r="4" fill="#111827" />
                <path d="M340 185 Q 350 175 360 185" stroke="#111827" strokeWidth="2" fill="none" />

                {/* Eye (Glowing) */}
                <circle cx="430" cy="180" r="12" fill="#FBBF24" stroke="#111827" strokeWidth="3" />
                <motion.circle 
                    cx="430" cy="180" r="4" fill="#000" 
                    animate={{ scale: isRoaring ? 0.3 : 1 }}
                />
                
                {/* Horns */}
                <path d="M480 150 L 470 80 L 500 130" fill="#FEF3C7" stroke="#111827" strokeWidth="3" />
                <path d="M500 160 L 520 100 L 530 150" fill="#FEF3C7" stroke="#111827" strokeWidth="3" />

                {/* Upper Teeth */}
                <path d="M330 220 L 335 245 L 350 225" fill="#FEF3C7" stroke="#111827" strokeWidth="2" />
                <path d="M360 225 L 365 250 L 380 228" fill="#FEF3C7" stroke="#111827" strokeWidth="2" />
                <path d="M400 225 L 405 245 L 420 225" fill="#FEF3C7" stroke="#111827" strokeWidth="2" />

                {/* Stitches */}
                <path d="M400 160 L 420 150" stroke="#111827" strokeWidth="2" />
                <line x1="405" y1="152" x2="405" y2="162" stroke="#111827" strokeWidth="2" />
                <line x1="415" y1="148" x2="415" y2="158" stroke="#111827" strokeWidth="2" />
            </g>
        </motion.g>

      </motion.svg>
    </div>
  );
};

// Individual Fire Particle Component
const FireParticle: React.FC<{ delay: number }> = ({ delay }) => {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: '20px', // Smaller base size
        height: '20px',
        background: 'radial-gradient(circle, #FEF08A 0%, #EA580C 50%, transparent 100%)',
        filter: 'blur(2px)',
        mixBlendMode: 'screen'
      }}
      initial={{ 
        x: 0, 
        y: 0, 
        scale: 0.2, 
        opacity: 0 
      }}
      animate={{ 
        x: [-20, -150 - Math.random() * 200], // Shoot left relative to new container size
        y: (Math.random() - 0.5) * 100, // Spread Y
        scale: [0.5, 3], // Grow
        opacity: [1, 0] // Fade out
      }}
      transition={{ 
        duration: 1 + Math.random() * 0.5, 
        repeat: Infinity, 
        delay: delay,
        ease: "easeOut" 
      }}
    />
  );
};

export default ZombieDragon;