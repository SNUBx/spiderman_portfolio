import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function WebBackground() {
  const [webs, setWebs] = useState<any[]>([]);
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    const generateWebs = () => {
      const newWebs = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        x1: Math.random() * 100,
        y1: Math.random() * 100,
        x2: Math.random() * 100,
        y2: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 10 + Math.random() * 20
      }));
      setWebs(newWebs);

      const newParticles = Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        duration: 20 + Math.random() * 30,
        delay: Math.random() * -20
      }));
      setParticles(newParticles);
    };

    generateWebs();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Drifting Web Particles */}
      {particles.map((p) => (
        <motion.div
          key={`particle-${p.id}`}
          initial={{ x: `${p.x}%`, y: `${p.y}%`, opacity: 0 }}
          animate={{ 
            x: [`${p.x}%`, `${(p.x + 10) % 100}%`],
            y: [`${p.y}%`, `${(p.y - 15) % 100}%`],
            opacity: [0, 0.2, 0]
          }}
          transition={{ 
            duration: p.duration, 
            repeat: Infinity, 
            ease: "linear",
            delay: p.delay 
          }}
          style={{ width: p.size, height: p.size * 10 }}
          className="absolute bg-white rounded-full blur-[1px]"
        />
      ))}

      {/* City Skyline Background Silhouette (Scrolling) */}
      <div className="absolute inset-x-0 bottom-0 h-64 opacity-5 overflow-hidden">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="flex items-end gap-2 h-full whitespace-nowrap"
        >
          {Array.from({ length: 40 }).map((_, i) => (
            <div 
              key={i} 
              className="bg-black shrink-0 relative" 
              style={{ 
                width: `${Math.random() * 150 + 50}px`, 
                height: `${Math.random() * 100 + 40}%` 
              }} 
            >
              <div className="absolute inset-0 grid grid-cols-2 gap-1 p-2 opacity-20">
                {Array.from({ length: 8 }).map((_, j) => (
                  <div key={j} className="bg-white/50 w-2 h-2 rounded-sm" />
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <svg className="w-full h-full opacity-10">
        <defs>
          <pattern id="dotPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="black" opacity="0.1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dotPattern)" />
        {webs.map((web) => (
          <motion.line
            key={web.id}
            x1={`${web.x1}%`}
            y1={`${web.y1}%`}
            x2={`${web.x2}%`}
            y2={`${web.y2}%`}
            stroke="black"
            strokeWidth="0.5"
            strokeOpacity="0.3"
            initial={{ pathLength: 0, opacity: 0, x: 0, y: 0 }}
            animate={{ 
              pathLength: [0, 1, 0], 
              opacity: [0, 1, 0],
              x: [0, 10, 0],
              y: [0, -5, 0]
            }}
            transition={{ duration: web.duration, repeat: Infinity, delay: web.delay }}
          />
        ))}
      </svg>

      {/* Spider Crawling Animation */}
      <div className="absolute top-0 right-[15%] w-[1px] h-full bg-black/5" />
      <motion.div 
        animate={{ y: ['-10vh', '110vh'] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 right-[15%] -translate-x-1/2 opacity-20"
      >
        <div className="w-6 h-6 bg-black rounded-full relative">
           <div className="absolute top-1/2 left-full w-4 h-[2px] bg-black rotate-[30deg]" />
           <div className="absolute top-1/2 left-full w-4 h-[2px] bg-black -rotate-[30deg]" />
           <div className="absolute top-1/2 right-full w-4 h-[2px] bg-black rotate-[150deg]" />
           <div className="absolute top-1/2 right-full w-4 h-[2px] bg-black -rotate-[150deg]" />
           <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-[1px] h-10 bg-black" />
        </div>
      </motion.div>
      
      {/* Web Corner Overlay */}
      <motion.div 
        animate={{ rotate: [-2, 2, -2], scale: [3, 3.1, 3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-0 w-64 h-64 opacity-5 -translate-x-1/2 -translate-y-1/2 origin-top-left"
      >
         <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="0" cy="0" r="10" stroke="black" fill="none" strokeWidth="0.5" />
            <circle cx="0" cy="0" r="20" stroke="black" fill="none" strokeWidth="0.5" />
            <circle cx="0" cy="0" r="30" stroke="black" fill="none" strokeWidth="0.5" />
            <circle cx="0" cy="0" r="40" stroke="black" fill="none" strokeWidth="0.5" />
            <line x1="0" y1="0" x2="100" y2="100" stroke="black" strokeWidth="0.5" />
            <line x1="0" y1="0" x2="100" y2="50" stroke="black" strokeWidth="0.5" />
            <line x1="0" y1="0" x2="50" y2="100" stroke="black" strokeWidth="0.5" />
         </svg>
      </motion.div>
    </div>
  );
}
