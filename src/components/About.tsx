import { motion } from 'motion/react';
import { FUN_FACTS } from '../constants';
import { AlertTriangle, Camera, Star, Book } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 relative px-6 overflow-hidden">
      <div className="absolute inset-0 halftone pointer-events-none opacity-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-[10px] border-black p-0 group overflow-hidden" style={{ borderColor: 'var(--theme-shadow)' }}>
          
          {/* Panel 1: The Student */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-4 p-12 border-b-[10px] lg:border-b-0 lg:border-r-[10px] relative"
            style={{ backgroundColor: 'var(--theme-panel-bg)', borderColor: 'var(--theme-shadow)' }}
          >
             <div className="absolute top-6 left-6 bg-spidey-red text-white p-2 font-comic text-2xl rotate-[-5deg] z-10">
               BIO-FILE: 1962
             </div>
             
             <div className="aspect-[4/5] bg-zinc-100 mb-8 border-4 border-black/10 overflow-hidden group-hover:border-spidey-red transition-colors">
                {/* Replace src with your own image path */}
                <img 
                  src="https://images.unsplash.com/photo-1635805737707-575885ab0820?w=800&auto=format&fit=crop&q=60" 
                  // src="/path/to/your/real-photo.jpg"
                  alt="Peter Parker"
                  className="w-full h-full object-cover grayscale brightness-90 contrast-125"
                />
             </div>
             
             <h1 className="text-5xl font-comic text-zinc-900 mb-4 italic">PETER PARKER</h1>
             <p className="font-marker text-zinc-500 text-xl italic uppercase mb-6 tracking-widest">MAJOR: PHYSICS & WEB-DEV</p>
             
             <div className="flex gap-4">
                <div className="w-12 h-12 bg-spidey-blue rounded-full flex items-center justify-center text-white">
                   <Book className="w-6 h-6" />
                </div>
                <div className="w-12 h-12 bg-spidey-red rounded-full flex items-center justify-center text-white">
                   <Star className="w-6 h-6" />
                </div>
             </div>
          </motion.div>

          {/* Panel 2: The Story */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-8 p-12 relative overflow-hidden flex flex-col justify-center"
            style={{ backgroundColor: 'var(--theme-secondary)', color: 'white' }}
          >
             <div className="absolute inset-0 halftone opacity-20" />
             
             <div className="relative z-10 space-y-12">
                <div className="speech-bubble text-3xl leading-snug transform rotate-1">
                  "I'm just a high school student from Queens. Most people know me as the 'Web-Guy', but my real superpower is debugging at 3 AM."
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-2xl font-comic">
                   <div className="p-8 border-4 border-black rotate-[-1deg]" style={{ backgroundColor: 'var(--theme-panel-bg)', color: 'var(--theme-text)', borderColor: 'var(--theme-shadow)' }}>
                      <h3 className="text-spidey-red mb-4 underline">STRENGTHS</h3>
                      <ul className="space-y-2">
                        <li>◈ REACT SWINGING</li>
                        <li>◈ NODE AGILITY</li>
                        <li>◈ TYPESCRIPT CLAWING</li>
                      </ul>
                   </div>
                   <div className="p-8 border-4 border-black rotate-[1deg]" style={{ backgroundColor: 'var(--theme-panel-bg)', color: 'var(--theme-text)', borderColor: 'var(--theme-shadow)' }}>
                      <h3 className="text-spidey-blue mb-4 underline">WEAKNESSES</h3>
                      <ul className="space-y-2">
                        <li>◈ CHIMICHANGAS (SORRY WADE)</li>
                        <li>◈ MIDTERMS</li>
                        <li>◈ MJ'S GLARE</li>
                      </ul>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>

        {/* Fun Facts Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
           {FUN_FACTS.map((fact, i) => (
             <motion.div
               key={i}
               whileHover={{ y: -10, rotate: i % 2 === 0 ? 2 : -2 }}
               className="comic-panel p-8 bg-white relative group"
             >
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-spidey-red text-white flex items-center justify-center rounded-sm font-comic text-2xl border-4 border-black">
                  !
                </div>
                <p className="font-comic text-2xl text-zinc-600 group-hover:text-spidey-red transition-colors leading-tight">
                   {fact}
                </p>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}
