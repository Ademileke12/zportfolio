import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { Project } from '../types';
import { ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const ySpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useMotionTemplate`calc(${ySpring} * -0.5deg)`;
  const rotateY = useMotionTemplate`calc(${xSpring} * 0.5deg)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = (mouseX / width - 0.5) * 20;
    const yPct = (mouseY / height - 0.5) * 20;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full min-w-[320px] h-[450px] rounded-[32px] bg-slate-800 border-4 border-black shadow-hard group perspective-1000 cursor-none interactive-target"
    >
      {/* Inner Glow Container */}
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="absolute inset-4 rounded-2xl bg-slate-900 border-2 border-slate-700 overflow-hidden flex flex-col relative"
      >
        {/* Holographic/Scanline Overlay */}
        <div className="absolute inset-0 pointer-events-none z-20 opacity-0 group-hover:opacity-20 transition-opacity duration-500" 
             style={{ background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 2px, 3px 100%' }}>
        </div>

        {/* Image Area */}
        <div className="h-48 w-full bg-slate-700 relative overflow-hidden group-hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-shadow duration-500">
            <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
            
            <div className="absolute top-2 right-2 bg-cartoon-yellow text-black text-xs font-bold px-2 py-1 rounded-lg border-2 border-black transform rotate-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                {project.category}
            </div>
        </div>

        {/* Content Area */}
        <div className="p-4 flex flex-col flex-grow relative z-30">
            <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-cartoon-purple transition-colors">{project.title}</h3>
            <p className="text-slate-400 text-sm mb-4 flex-grow font-sans leading-relaxed">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-bold px-2 py-1 rounded-md bg-slate-800 border border-slate-600 text-cartoon-purple group-hover:border-cartoon-purple transition-colors">
                        {tag}
                    </span>
                ))}
            </div>

            <a 
                href={project.link} 
                className="mt-auto w-full flex items-center justify-center gap-2 bg-white text-black py-2 rounded-xl font-bold border-2 border-black hover:bg-cartoon-purple hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
                View Artifact <ExternalLink size={16} />
            </a>
        </div>
      </div>

      {/* Decorative Corner Screws */}
      <div className="absolute top-2 left-2 w-3 h-3 rounded-full bg-slate-600 border border-black z-10" />
      <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-slate-600 border border-black z-10" />
      <div className="absolute bottom-2 left-2 w-3 h-3 rounded-full bg-slate-600 border border-black z-10" />
      <div className="absolute bottom-2 right-2 w-3 h-3 rounded-full bg-slate-600 border border-black z-10" />
      
    </motion.div>
  );
};

export default ProjectCard;