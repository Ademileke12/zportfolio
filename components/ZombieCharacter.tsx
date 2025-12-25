import React from 'react';
import { motion } from 'framer-motion';

const ZombieCharacter: React.FC = () => {
  return (
    <motion.div
      className="absolute bottom-0 z-10 pointer-events-none"
      initial={{ x: "-20vw" }}
      animate={{ x: "120vw" }}
      transition={{
        duration: 15,
        repeat: Infinity,
        ease: "linear",
      }}
      style={{ height: '80px', width: '80px' }}
    >
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Shadow */}
        <ellipse cx="50" cy="95" rx="20" ry="3" fill="black" opacity="0.3" />

        {/* Back Leg */}
        <motion.path
          d="M45 75 L35 95"
          stroke="#374151"
          strokeWidth="6"
          strokeLinecap="round"
          animate={{ d: ["M45 75 L30 95", "M45 75 L60 95", "M45 75 L30 95"] }}
          transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
        />

        {/* Back Arm */}
        <motion.path 
            d="M45 55 L75 55" 
            stroke="#4D7C0F" 
            strokeWidth="6" 
            strokeLinecap="round"
            animate={{ rotate: [-5, 5, -5] }}
            style={{ originX: 0, originY: 0.5 }}
        />

        {/* Body */}
        <rect x="35" y="45" width="30" height="35" rx="4" fill="#65A30D" stroke="#000" strokeWidth="3" />
        <rect x="35" y="70" width="30" height="10" fill="#374151" stroke="#000" strokeWidth="3" /> {/* Pants */}

        {/* Front Leg */}
        <motion.path
          d="M55 75 L65 95"
          stroke="#374151"
          strokeWidth="6"
          strokeLinecap="round"
          animate={{ d: ["M55 75 L70 95", "M55 75 L40 95", "M55 75 L70 95"] }}
          transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
        />

        {/* Head */}
        <g transform="translate(0, -2)">
            <rect x="25" y="15" width="50" height="40" rx="8" fill="#65A30D" stroke="#000" strokeWidth="3" />
            
            {/* Eyes */}
            <circle cx="40" cy="30" r="6" fill="#FBBF24" stroke="#000" strokeWidth="2" />
            <circle cx="40" cy="30" r="1" fill="#000" /> {/* Pupil */}
            
            <circle cx="65" cy="30" r="4" fill="#FBBF24" stroke="#000" strokeWidth="2" />
            <circle cx="65" cy="30" r="1" fill="#000" /> {/* Pupil */}
            
            {/* Mouth */}
            <path d="M35 45 Q50 50 65 45" stroke="#000" strokeWidth="2" fill="none" />
            <line x1="40" y1="43" x2="40" y2="49" stroke="#000" strokeWidth="2" />
            <line x1="50" y1="44" x2="50" y2="50" stroke="#000" strokeWidth="2" />
            <line x1="60" y1="43" x2="60" y2="49" stroke="#000" strokeWidth="2" />
            
            {/* Brain/Scar */}
            <path d="M30 15 L35 10 L45 15" stroke="#000" strokeWidth="2" fill="none" />
            <path d="M36 11 L38 14" stroke="#000" strokeWidth="2" />
            <path d="M40 10 L42 13" stroke="#000" strokeWidth="2" />
        </g>

        {/* Front Arm */}
        <motion.path 
            d="M50 55 L80 55" 
            stroke="#65A30D" 
            strokeWidth="6" 
            strokeLinecap="round"
            animate={{ rotate: [5, -5, 5] }}
            style={{ originX: 0, originY: 0.5 }}
        />
        {/* Shirt Sleeve */}
        <path d="M45 45 L45 58 L55 58 L55 45" fill="#374151" stroke="#000" strokeWidth="2" /> 

      </motion.svg>
    </motion.div>
  );
};

export default ZombieCharacter;