import React from 'react';
import { motion } from 'framer-motion';
import { Skill } from '../types';

interface SkillBarProps {
  skill: Skill;
  index: number;
}

const SkillBar: React.FC<SkillBarProps> = ({ skill, index }) => {
  return (
    <div className="w-full mb-6">
      <div className="flex justify-between items-end mb-2">
        <h4 className="font-display font-bold text-lg text-white tracking-wide uppercase">
          {skill.name}
        </h4>
        <span className="font-mono text-cartoon-yellow font-bold">LVL {skill.level}</span>
      </div>
      
      <div className="relative h-8 bg-slate-800 rounded-full border-4 border-black overflow-hidden shadow-inner">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-20" 
             style={{ backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px' }}>
        </div>

        {/* Fill Animation */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
          className={`h-full ${skill.color} relative`}
        >
          {/* Glossy Top Highlight */}
          <div className="absolute top-0 left-0 right-0 h-1/3 bg-white opacity-30 rounded-full mx-1 mt-1"></div>
          
          {/* Particles/Sparkles (Simplified via CSS) */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full animate-pulse"></div>
        </motion.div>
      </div>
    </div>
  );
};

export default SkillBar;