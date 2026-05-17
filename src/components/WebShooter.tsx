import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function WebShooter() {
  const [webs, setWebs] = useState<{ id: number, x: number, y: number }[]>([]);

  const handleShoot = useCallback((e: MouseEvent) => {
    const id = Date.now();
    setWebs(prev => [...prev, { id, x: e.clientX, y: e.clientY }]);
    setTimeout(() => {
      setWebs(prev => prev.filter(w => w.id !== id));
    }, 600);
  }, []);

  useEffect(() => {
    window.addEventListener('click', handleShoot);
    return () => window.removeEventListener('click', handleShoot);
  }, [handleShoot]);

  return (
    <div 
      className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
    >
      <AnimatePresence>
        {webs.map((web) => (
          <motion.div
            key={web.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 2, opacity: 0.8 }}
            exit={{ opacity: 0 }}
            style={{ 
              position: 'fixed',
              left: web.x - 50,
              top: web.y - 50,
              width: 100,
              height: 100,
              pointerEvents: 'none'
            }}
          >
            <svg viewBox="0 0 100 100">
              <path 
                d="M50 0 L50 100 M0 50 L100 50 M15 15 L85 85 M85 15 L15 85 M25 50 Q50 25 75 50 Q50 75 25 50" 
                stroke="white" 
                strokeWidth="2" 
                fill="none" 
                className="drop-shadow-lg"
              />
              <circle cx="50" cy="50" r="2" fill="white" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
      <div className="absolute bottom-10 right-10 pointer-events-auto">
        <div className="bg-spidey-red text-white p-4 comic-panel rotate-3 font-comic text-xl shadow-[4px_4px_0px_#000]">
           CLICK ANYWHERE TO THWIP!
        </div>
      </div>
    </div>
  );
}
