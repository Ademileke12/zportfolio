import React from 'react';
import { motion } from 'framer-motion';
import CursorHand from './components/CursorHand';
import WalletButton from './components/WalletButton';
import ProjectCard from './components/ProjectCard';
import SkillBar from './components/SkillBar';
import InventoryItem from './components/InventoryItem';
import Terminal from './components/Terminal';
import RotaryPhone from './components/RotaryPhone';
import ZombieDragon from './components/ZombieDragon';
import { PROJECTS, SKILLS, TOOLS } from './constants';
import { ArrowDown } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-zombie-teal text-white font-sans selection:bg-zombie-orange selection:text-white relative overflow-hidden">
      <CursorHand />
      
      {/* Global Noise/Grunge Background */}
      <div className="bg-texture z-0"></div>
      
      {/* Navigation / Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center pointer-events-none">
        <div className="pointer-events-auto">
          <span className="font-display text-4xl font-black text-white drop-shadow-[3px_3px_0_#000] tracking-tighter transform -rotate-1 inline-block border-2 border-black bg-zombie-orange px-2 py-1 rounded-sm">
            COCO<span className="text-black">.ETH</span>
          </span>
        </div>
        <div className="pointer-events-auto">
          <WalletButton />
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col items-center justify-center relative pt-20 px-4">
        
        {/* Sky Elements - Clouds */}
        <div className="absolute inset-0 pointer-events-none z-0">
            {/* Cloud Left */}
            <motion.svg 
                initial={{ x: -100 }} animate={{ x: 20 }} transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                className="absolute top-24 left-[10%] w-64 text-zombie-dark opacity-80" viewBox="0 0 24 12" fill="currentColor">
                <path d="M18,6c0-2.2-1.8-4-4-4c-0.4,0-0.8,0.1-1.2,0.2C12.1,0.9,10.6,0,9,0C5.7,0,3,2.7,3,6C1.3,6,0,7.3,0,9s1.3,3,3,3h16c2.8,0,5-2.2,5-5S21.8,6,18,6z"/>
            </motion.svg>
            
            {/* Cloud Right */}
            <motion.svg 
                initial={{ x: 50 }} animate={{ x: -50 }} transition={{ duration: 15, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                className="absolute top-40 right-[15%] w-48 text-zombie-dark opacity-60" viewBox="0 0 24 12" fill="currentColor">
                <path d="M18,6c0-2.2-1.8-4-4-4c-0.4,0-0.8,0.1-1.2,0.2C12.1,0.9,10.6,0,9,0C5.7,0,3,2.7,3,6C1.3,6,0,7.3,0,9s1.3,3,3,3h16c2.8,0,5-2.2,5-5S21.8,6,18,6z"/>
            </motion.svg>
        </div>

        <div className="text-center z-10 max-w-5xl relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block"
          >
            <span className="font-display text-2xl md:text-3xl text-zombie-yellow font-black drop-shadow-md mb-2 block tracking-widest uppercase transform rotate-2">
                Beware!
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            className="text-7xl md:text-9xl font-display font-black text-zombie-orange mb-8 leading-[0.9] tracking-tight"
            style={{ 
              textShadow: '8px 8px 0px #000',
              WebkitTextStroke: '2px black'
            }}
          >
            CREATIVE <br />
            <span className="text-white">
              MONSTER
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl text-white font-medium max-w-2xl mx-auto leading-relaxed mb-12 drop-shadow-md font-display"
          >
            Devouring complex problems and spitting out <span className="text-zombie-yellow font-bold underline decoration-4 underline-offset-4 decoration-black">Web3 Masterpieces</span>.
          </motion.p>
          
           <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
           >
             <button className="px-8 py-4 bg-white text-black font-display font-black text-xl rounded-lg border-4 border-black shadow-hard hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all interactive-target uppercase">
                View Artifacts
             </button>
             <button className="px-8 py-4 bg-zombie-orange text-white font-display font-black text-xl rounded-lg border-4 border-black shadow-hard hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all interactive-target uppercase">
                Contact Me
             </button>
           </motion.div>
        </div>

        {/* Foreground Grass Silhouette */}
        <div className="absolute bottom-0 left-0 right-0 z-20 h-24 md:h-32 w-full text-zombie-dark">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 320" fill="currentColor">
                <path fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                {/* Spiky bits overlay for grass feel */}
                <path d="M0,320 L20,280 L40,320 L60,260 L80,320 L100,290 L120,320 L140,250 L160,320 Z" fill="currentColor" transform="translate(0, 20) scale(1, 0.5)" />
                <path d="M1200,320 L1220,280 L1240,320 L1260,260 L1280,320 L1300,290 L1320,320 L1340,250 L1360,320 Z" fill="currentColor" transform="translate(0, 20) scale(1, 0.5)" />
            </svg>
        </div>
      </section>

      {/* THE VAULT (PROJECTS) */}
      <section className="py-32 bg-zombie-dark border-t-4 border-black relative overflow-hidden z-10">
        <div className="container mx-auto px-4 relative z-10">
          <div className="mb-20 text-center">
             <h2 className="text-6xl font-display font-black text-white inline-block relative z-10 drop-shadow-hard tracking-tight uppercase"
                 style={{ textShadow: '4px 4px 0px #65A30D' }}
             >
               The Graveyard
             </h2>
             <p className="mt-6 text-xl text-slate-400 font-medium font-display">Dig up my past projects.</p>
          </div>

          <div className="flex overflow-x-auto pb-16 gap-12 px-4 scrollbar-hide snap-x snap-mandatory perspective-1000">
            {PROJECTS.map((project) => (
              <div key={project.id} className="snap-center transform transition-all duration-300 hover:scale-105">
                <ProjectCard project={project} />
              </div>
            ))}
            <div className="w-4 shrink-0" />
          </div>
        </div>
        
        {/* Bottom jagged divider */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-zombie-teal" 
             style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0, 80% 60%, 60% 10%, 40% 70%, 20% 20%, 0 50%)' }}>
        </div>
      </section>

      {/* STATS & INVENTORY */}
      <section className="py-32 bg-zombie-teal relative z-10">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                
                {/* Stats / Skills */}
                <div>
                     <h2 className="text-5xl font-display font-black text-white mb-12 drop-shadow-hard flex items-center gap-6"
                         style={{ textShadow: '4px 4px 0px #000' }}>
                        <div className="w-12 h-12 bg-zombie-yellow rounded-lg border-4 border-black shadow-[4px_4px_0_0_#000] flex items-center justify-center text-black font-bold text-2xl animate-pulse">!</div>
                        SURVIVAL SKILLS
                    </h2>
                    <div className="bg-[#48635e] p-10 rounded-sm border-4 border-black shadow-hard relative">
                        {/* Decorative nails */}
                        <div className="absolute top-2 left-2 w-3 h-3 bg-gray-400 rounded-full border border-black"></div>
                        <div className="absolute top-2 right-2 w-3 h-3 bg-gray-400 rounded-full border border-black"></div>
                        <div className="absolute bottom-2 left-2 w-3 h-3 bg-gray-400 rounded-full border border-black"></div>
                        <div className="absolute bottom-2 right-2 w-3 h-3 bg-gray-400 rounded-full border border-black"></div>

                        {SKILLS.map((skill, index) => (
                            <SkillBar key={skill.name} skill={skill} index={index} />
                        ))}
                    </div>
                </div>

                {/* Inventory / Tools */}
                <div>
                    <h2 className="text-5xl font-display font-black text-white mb-12 drop-shadow-hard flex items-center gap-6 justify-end"
                        style={{ textShadow: '4px 4px 0px #000' }}>
                        LOOT
                        <div className="w-12 h-12 bg-zombie-orange rounded-lg border-4 border-black shadow-[4px_4px_0_0_#000] flex items-center justify-center text-white font-bold text-2xl">?</div>
                    </h2>
                    <div className="flex flex-wrap justify-center lg:justify-end gap-4">
                        {TOOLS.map((tool, index) => (
                            <InventoryItem key={tool.name} tool={tool} index={index} />
                        ))}
                    </div>
                </div>

            </div>
        </div>
      </section>
      
      {/* HOTLINE (NEW SECTION) */}
      <section className="py-24 bg-[#0a0f18] relative z-10 border-t-4 border-black">
        <div className="container mx-auto px-4 flex flex-col items-center">
            <h2 className="text-5xl font-display font-black text-zombie-yellow mb-4 drop-shadow-hard uppercase text-center"
                style={{ textShadow: '4px 4px 0px #000' }}>
               Zombie Hotline
            </h2>
            <p className="text-gray-400 mb-12 text-center max-w-lg font-display tracking-widest uppercase">
               Dial 3 digits to summon help... or something else.
            </p>
            <RotaryPhone />
        </div>
        
        {/* Jagged Divider Bottom */}
         <div className="absolute bottom-0 left-0 right-0 h-12 bg-zombie-dark" 
             style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0, 85% 60%, 70% 20%, 50% 80%, 30% 10%, 15% 70%, 0 20%)' }}>
        </div>
      </section>

      {/* TERMINAL (CONTACT) */}
      <section className="py-32 pb-48 bg-zombie-dark z-10 relative">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-6xl font-display font-black text-zombie-green mb-6 drop-shadow-hard"
                style={{ textShadow: '4px 4px 0px #000', WebkitTextStroke: '1px white' }}>
               SEND SIGNAL
            </h2>
            <p className="text-slate-400 text-xl mb-16 font-display uppercase tracking-widest">Before the zombies get here.</p>
            
            <div className="transform transition-transform hover:scale-[1.02] duration-300">
               <Terminal />
            </div>
        </div>
        
        {/* Grass Silhouette Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-20 text-black">
             <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 100" fill="currentColor">
                <path d="M0,100 L40,40 L80,100 L120,60 L160,100 L200,20 L240,100 L280,50 L320,100 L1440,100 Z" />
                <path d="M1440,100 L1400,30 L1360,100 L1320,50 L1280,100 L1240,40 L1200,100 L1160,20 L1120,100 Z" />
             </svg>
        </div>
      </section>

      <footer className="bg-black text-white py-12 text-center font-mono text-sm border-t-2 border-slate-800 z-20 relative overflow-hidden h-[300px] flex items-end justify-center">
        <ZombieDragon />
        <p className="opacity-50 relative z-10 pb-4">&copy; {new Date().getFullYear()} Z-LEVEL SURVIVOR.</p>
      </footer>
    </div>
  );
};

export default App;