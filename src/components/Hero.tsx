import { motion, useMotionValue, useTransform } from 'motion/react';
import { Camera, Zap, Star } from 'lucide-react';
import { useEffect } from 'react';

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const eyeX = useTransform(mouseX, [-500, 500], [-20, 20]);
  const eyeY = useTransform(mouseY, [-500, 500], [-15, 15]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden px-6">
      <div className="absolute inset-0 halftone pointer-events-none opacity-10" />
      <div className="absolute inset-0 action-lines pointer-events-none" />
      
      <div className="max-w-7xl mx-auto z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Headlines */}
        <div className="lg:col-span-12 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="relative"
          >
            <div className="absolute -top-12 -left-16 animate-bounce hidden md:block">
               <div className="comic-panel bg-yellow-400 text-black px-4 py-1.5 rotate-[-12deg] font-comic text-xl">
                 AMAZING!
               </div>
            </div>

            <h1 className="text-6xl sm:text-9xl leading-[0.75] mb-4 select-none drop-shadow-[10px_10px_0px_var(--theme-shadow)]">
              <span className="block" style={{ color: 'var(--theme-text)' }}>PETER</span>
              <span className="text-spidey-red block">PARKER</span>
            </h1>
            
            <div className="absolute -bottom-6 -right-16 rotate-12 hidden md:block">
               <div className="comic-panel bg-spidey-accent text-white px-6 py-2 font-comic text-2xl">
                 THWIP!
               </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="max-w-xl mt-10"
          >
            <p className="text-xl sm:text-2xl font-comic italic leading-tight mb-8" style={{ color: 'var(--theme-text)', opacity: 0.8 }}>
               BUILDING THE WEB FOR THE <span className="text-spidey-red underline decoration-4 underline-offset-4" style={{ textDecorationColor: 'var(--theme-shadow)' }}>NEXT GENERATION</span>.
            </p>
            
            <div className="flex flex-wrap gap-6 justify-center">
              <motion.button 
                whileHover={{ scale: 1.1, rotate: -2 }}
                whileTap={{ scale: 0.9 }}
                className="bg-spidey-red text-white p-5 comic-panel font-comic text-2xl"
                // onClick={() => window.open('/path/to/resume.pdf', '_blank')}
              >
                VIEW THE LOGS
              </motion.button>
              
              <div className="flex flex-col items-center gap-1">
                {/* 
                <a href="https://github.com/your-username" target="_blank" className="comic-panel bg-white p-3 rotate-2 hover:bg-black hover:text-white transition-colors">
                  <span className="font-comic text-xl">GH</span>
                </a> 
                */}
                <div className="comic-panel bg-white p-3 rotate-2">
                  <Star className="w-8 h-8 text-yellow-500 fill-current" />
                </div>
                <span className="font-comic text-xs text-zinc-400 uppercase tracking-widest">STUDENT OF THE YEAR</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Mask */}
        <div className="lg:col-span-12 flex justify-center mt-12">
           <motion.div 
              className="relative w-full max-w-lg aspect-video comic-panel bg-zinc-900 p-3 transform hover:scale-105 transition-transform"
              initial={{ rotate: 1 }}
           >
              <div className="absolute inset-0 halftone opacity-20 pointer-events-none" />
              <div className="w-full h-full bg-spidey-red rounded-lg relative overflow-hidden flex items-center justify-center border-4 border-black group">
                 <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(circle, transparent 20%, #000 20%, #000 21%, transparent 21%)', backgroundSize: '40px 40px' }} />
                 
                 <div className="flex gap-12 relative z-10 scale-125">
                    <motion.div 
                      style={{ x: eyeX, y: eyeY }}
                      className="w-24 h-16 bg-white rounded-full border-4 border-black rotate-12 shadow-xl relative overflow-hidden"
                    >
                       <div className="absolute inset-0 border-t-4 border-zinc-200" />
                    </motion.div>
                    <motion.div 
                      style={{ x: eyeX, y: eyeY }}
                      className="w-24 h-16 bg-white rounded-full border-4 border-black -rotate-12 shadow-xl relative overflow-hidden"
                    >
                       <div className="absolute inset-0 border-t-4 border-zinc-200" />
                    </motion.div>
                 </div>

                 <div className="absolute bottom-4 right-4 speech-bubble opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 text-xl font-comic">
                    DON'T TELL ANYONE!
                 </div>
              </div>
           </motion.div>
        </div>
      </div>
    </section>
  );
}

