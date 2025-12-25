import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Terminal: React.FC = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>(['> Initializing connection...', '> System ready. Type a message to contact.']);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setHistory(prev => [...prev, `> User: ${input}`, `> System: Message sent! (Simulation)`]);
    setInput('');
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-2 bg-gray-800 rounded-t-[32px] rounded-b-lg border-4 border-black shadow-hard">
      {/* Terminal Header */}
      <div className="bg-gray-700 h-10 rounded-t-[24px] flex items-center px-4 gap-2 border-b-4 border-black">
        <div className="w-4 h-4 rounded-full bg-red-500 border border-black"></div>
        <div className="w-4 h-4 rounded-full bg-yellow-500 border border-black"></div>
        <div className="w-4 h-4 rounded-full bg-green-500 border border-black"></div>
        <div className="ml-auto font-mono text-xs text-gray-400">root@portfolio:~</div>
      </div>

      {/* Terminal Body */}
      <div className="bg-black p-6 font-mono text-green-400 min-h-[300px] flex flex-col rounded-b-sm">
        <div className="flex-grow space-y-2 mb-4 overflow-y-auto max-h-[400px]">
          {history.map((line, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {line}
            </motion.div>
          ))}
        </div>
        
        <form onSubmit={handleSubmit} className="flex gap-2">
            <span className="text-purple-500">{'>'}</span>
            <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="bg-transparent outline-none flex-grow text-white caret-green-500"
                placeholder="Start typing..."
                autoFocus
            />
        </form>
      </div>
    </div>
  );
};

export default Terminal;