import React from 'react';
import { motion } from 'framer-motion';
import { getIcon } from '../constants';
import { Tool } from '../types';

interface InventoryItemProps {
  tool: Tool;
  index: number;
}

const InventoryItem: React.FC<InventoryItemProps> = ({ tool, index }) => {
  const IconComponent = getIcon(tool.icon);

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [-5, 5, -5] }}
      transition={{ 
        duration: 4, 
        repeat: Infinity, 
        ease: "easeInOut",
        delay: index * 0.2 // Stagger the bobbing
      }}
      whileHover={{ scale: 1.1, rotate: 10, transition: { duration: 0.2 } }}
      className="flex flex-col items-center justify-center p-4 bg-slate-800 rounded-2xl border-2 border-black shadow-hard-sm w-24 h-24 sm:w-32 sm:h-32 m-2"
    >
      <div className="p-3 bg-slate-700 rounded-xl mb-2 border border-slate-600">
        <IconComponent size={32} className="text-cartoon-purple" />
      </div>
      <span className="text-xs sm:text-sm font-bold text-slate-300 text-center">{tool.name}</span>
    </motion.div>
  );
};

export default InventoryItem;