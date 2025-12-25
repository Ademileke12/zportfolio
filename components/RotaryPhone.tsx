import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Phone, Delete } from 'lucide-react';

const RotaryPhone: React.FC = () => {
  const [dialedNumbers, setDialedNumbers] = useState<string>("");
  const [isDialing, setIsDialing] = useState(false);
  const [statusMessage, setStatusMessage] = useState("READY TO CALL");
  const controls = useAnimation();

  // Speech Synthesis Helper
  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 0.8; // Deeper, zombie-like tone
      window.speechSynthesis.cancel(); // Stop previous
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleDial = async (num: number) => {
    if (isDialing) return;
    setIsDialing(true);

    // Calculate rotation angle.
    // In a standard rotary, 1 is approx 60deg from the stop, 0 is approx 300deg.
    // We simulate this by rotating the disk based on the number value.
    // 1 = small rotation, 0 = large rotation.
    // Mapping: 1->1, ... 9->9, 0->10
    const value = num === 0 ? 10 : num;
    const rotateAngle = value * 35; // Degrees to rotate

    // 1. Rotate Clockwise (The user pulling the dial)
    await controls.start({
      rotate: rotateAngle,
      transition: { duration: value * 0.15, ease: "easeOut" } // Further numbers take longer
    });

    // 2. Add number to state & Speak
    const newNumber = dialedNumbers + num;
    setDialedNumbers(newNumber);
    speak(num.toString());

    // 3. Rotate Back (Spring release)
    await controls.start({
      rotate: 0,
      transition: { type: "spring", stiffness: 150, damping: 15, mass: 0.5 }
    });

    setIsDialing(false);
  };

  // Check for "Connection" logic
  useEffect(() => {
    if (dialedNumbers.length === 3) {
      handleCallEffect();
    }
  }, [dialedNumbers]);

  const handleCallEffect = () => {
    setStatusMessage("CONNECTING...");
    
    setTimeout(() => {
      const messages = [
        "The developer is currently fighting bugs. Try again later.",
        "Your soul has been uploaded to the blockchain.",
        "Leave a message after the scream.",
        "Error 404: Afterlife not found.",
        "Operator here. Do you have snacks?"
      ];
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      
      setStatusMessage(randomMsg.toUpperCase());
      speak(randomMsg);
      
      // Reset after delay
      setTimeout(() => {
        setDialedNumbers("");
        setStatusMessage("READY TO CALL");
      }, 5000);
    }, 1000);
  };

  const reset = () => {
    setDialedNumbers("");
    setStatusMessage("READY TO CALL");
  };

  // Geometry for holes
  // 10 holes distributed around the circle.
  // Starting from about -30deg (top rightish) to 270deg.
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

  return (
    <div className="relative w-full max-w-md mx-auto flex flex-col items-center">
      
      {/* Pager / Display Screen */}
      <div className="w-64 bg-gray-800 rounded-lg p-4 mb-8 border-4 border-black shadow-hard transform -rotate-2 relative overflow-hidden">
        <div className="bg-[#9ca38f] p-2 rounded-sm font-mono text-black font-bold tracking-widest text-center h-16 flex flex-col justify-center shadow-inner relative z-10">
          <div className="text-xl">{dialedNumbers || "---"}</div>
          <div className="text-[10px] opacity-70 border-t border-black/20 mt-1 pt-1 truncate">
            {statusMessage}
          </div>
        </div>
        {/* Screen Glare */}
        <div className="absolute top-0 right-0 w-16 h-full bg-white opacity-10 skew-x-[-20deg] pointer-events-none"></div>
      </div>

      {/* The Rotary Phone SVG */}
      <div className="relative w-[300px] h-[300px] sm:w-[350px] sm:h-[350px]">
        {/* Base Shadow */}
        <div className="absolute inset-4 rounded-full bg-black/50 blur-xl"></div>

        <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl interactive-target">
          
          {/* 1. Phone Body (Base) */}
          <circle cx="200" cy="200" r="190" fill="#1f2937" stroke="black" strokeWidth="6" />
          <circle cx="200" cy="200" r="170" fill="#111827" />

          {/* 2. Static Number Plate (Underneath) */}
          {/* We place the numbers on the base so they show through the holes when at rest, 
              but typically on a rotary, the numbers are outside the holes or printed on the base. 
              Let's put them on the white ring underneath. */}
          <circle cx="200" cy="200" r="130" fill="#f3f4f6" stroke="black" strokeWidth="2" />
          
          {/* Render Numbers on the base */}
          {numbers.map((num, i) => {
            const angleDeg = 60 + (i * 26); // Spread numbers
            const angleRad = (angleDeg * Math.PI) / 180;
            const r = 130; // Radius where numbers sit
            const x = 200 + r * Math.cos(angleRad); // Adjustment for text alignment
            const y = 200 + r * Math.sin(angleRad);
            
            return (
              <text 
                key={num} 
                x={x} 
                y={y} 
                textAnchor="middle" 
                dominantBaseline="middle" 
                fill="#65A30D" 
                fontSize="24" 
                fontWeight="900"
                fontFamily="Fredoka"
                transform={`rotate(${angleDeg + 90}, ${x}, ${y})`}
              >
                {num}
              </text>
            );
          })}

          {/* 3. The Finger Stop (The metal hook at approx 4-5 o'clock) */}
          {/* It needs to be ON TOP of the disk visually, or limiting it. 
              Actually, in real life it hangs over. We'll render it last. */}

          {/* 4. The Rotating Disk */}
          <motion.g
            animate={controls}
            style={{ originX: "200px", originY: "200px" }}
          >
             {/* Transparent Disk Body with Teal Tint */}
            <circle cx="200" cy="200" r="160" fill="rgba(88, 123, 117, 0.9)" stroke="black" strokeWidth="4" />
            
            {/* Center Cap */}
            <circle cx="200" cy="200" r="40" fill="#111827" stroke="black" strokeWidth="4" />
            
            {/* The Holes */}
            {numbers.map((num, i) => {
               // Must match the static number positions exactly when rotation is 0
               const angleDeg = 60 + (i * 26); 
               const angleRad = (angleDeg * Math.PI) / 180;
               const r = 130;
               const cx = 200 + r * Math.cos(angleRad);
               const cy = 200 + r * Math.sin(angleRad);

               return (
                 <g key={i} onClick={() => handleDial(num)} className="cursor-pointer group">
                   {/* The Hole Cutout (Simulated with white circle if we want "see through" look, or just a distinct color) */}
                   {/* To make it look like a hole revealing the number below, we usually use a mask. 
                       For simplicity, we use a transparent fill with a border, but we need to click it. */}
                   <circle 
                     cx={cx} 
                     cy={cy} 
                     r="22" 
                     fill="rgba(255,255,255,0.1)" 
                     stroke="black" 
                     strokeWidth="2" 
                     className="hover:fill-white/30 transition-colors"
                   />
                 </g>
               );
            })}
          </motion.g>

          {/* Finger Stop (Bone Shape) */}
          <path 
            d="M320 280 C 340 300, 360 280, 350 260 L 280 200" 
            stroke="black" 
            strokeWidth="8" 
            fill="none" 
            transform="translate(10, 80)"
          />
           <path 
            d="M360 330 L 300 290" 
            stroke="#FBBF24" 
            strokeWidth="12" 
            strokeLinecap="round" 
            filter="drop-shadow(2px 2px 0px black)"
          />

          {/* Central Logo/Text */}
          <text x="200" y="200" textAnchor="middle" dominantBaseline="middle" fill="#FBBF24" fontSize="12" fontWeight="bold" letterSpacing="1">
            HOTLINE
          </text>

        </svg>
      </div>

      <div className="mt-8 flex gap-4">
        <button 
            onClick={reset}
            className="flex items-center gap-2 px-6 py-2 bg-red-600 border-4 border-black text-white font-bold rounded-full shadow-hard-sm hover:translate-y-1 hover:shadow-none transition-all uppercase"
        >
            <Delete size={18} /> Clear
        </button>
        <button 
             onClick={() => handleCallEffect()}
             className="flex items-center gap-2 px-6 py-2 bg-zombie-green border-4 border-black text-white font-bold rounded-full shadow-hard-sm hover:translate-y-1 hover:shadow-none transition-all uppercase"
        >
            <Phone size={18} /> Call
        </button>
      </div>

    </div>
  );
};

export default RotaryPhone;