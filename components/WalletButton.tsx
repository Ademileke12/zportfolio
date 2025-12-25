import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet } from 'lucide-react';

const WalletButton: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  return (
    <button
      className="relative px-6 py-3 rounded-lg font-display font-bold text-lg border-4 border-black bg-[#9A3412] text-white overflow-hidden shadow-hard-sm transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsConnected(!isConnected)}
    >
      <motion.div
        className="absolute inset-0 bg-zombie-orange"
        initial={{ y: "100%" }}
        animate={{ y: isHovered || isConnected ? "0%" : "100%" }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      />
      
      <div className="relative z-10 flex items-center gap-2">
        <Wallet className="w-5 h-5 text-white" />
        <span className="text-white uppercase tracking-widest">
          {isConnected ? "0x12...34AB" : "Connect"}
        </span>
      </div>
    </button>
  );
};

export default WalletButton;