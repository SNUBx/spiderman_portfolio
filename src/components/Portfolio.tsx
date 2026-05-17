import { motion } from 'motion/react';
import { PROJECTS, SKILLS } from '../constants';
import { Cpu, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  return (
    <section id="projects" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 halftone pointer-events-none opacity-50" />
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 relative">
          <div className="absolute -top-12 left-0 bg-black text-white p-4 font-comic text-4xl rotate-1 z-10" style={{ backgroundColor: 'var(--theme-shadow)', color: 'white' }}>
             SELECTED MISSION FILES
          </div>
          <h2 className="text-8xl italic font-black uppercase leading-[0.8] mb-4 pt-12" style={{ color: 'var(--theme-text)' }}>
            AMAZING <br />
            <span className="text-spidey-red">PORTFOLIO</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-40">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="comic-panel p-0 flex flex-col group relative overflow-hidden bg-white"
            >
              <div className="aspect-[16/10] relative overflow-hidden border-b-[6px] border-black">
                <img 
                   src={project.image} 
                   alt={project.title}
                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 contrast-125 saturate-150"
                />
                <div className="absolute inset-0 halftone opacity-30 mix-blend-overlay" />
                
                <div className="absolute top-4 left-4 bg-spidey-red text-white p-2 font-comic text-xl border-4 border-black">
                  TASK #{project.id}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-4xl font-comic uppercase mb-4 group-hover:text-spidey-red transition-colors flex items-center justify-between" style={{ color: 'var(--theme-text)' }}>
                  {project.title}
                  <ExternalLink className="w-8 h-8 group-hover:translate-x-2 transition-transform" style={{ color: 'var(--theme-shadow)' }} />
                </h3>
                
                <p className="mb-8 font-sans font-bold text-lg leading-relaxed flex-1 italic" style={{ color: 'var(--theme-text)', opacity: 0.7 }}>
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 pt-6 border-t-4 border-black/5">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-black uppercase bg-spidey-blue text-white px-3 py-1 border-2 border-black rotate-1">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Arsenal Section */}
        <div className="bg-spidey-red p-12 border-[10px] border-black comic-panel relative overflow-hidden">
           <div className="absolute inset-0 halftone opacity-20" />
           <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/3 text-center lg:text-left">
                <h2 className="text-7xl font-comic text-white mb-6 uppercase leading-tight drop-shadow-2xl">
                  TECH <br /> ARSENAL
                </h2>
                <div className="comic-panel bg-white p-6 rotate-[-2deg] hidden lg:block">
                   <p className="font-marker text-2xl text-zinc-900">
                     "My shooters are calibrated for maximum performance."
                   </p>
                </div>
              </div>

              <div className="lg:w-2/3 grid grid-cols-2 sm:grid-cols-4 gap-6">
                 {SKILLS.map((skill) => (
                   <motion.div
                     key={skill}
                     whileHover={{ scale: 1.1, rotate: 2 }}
                     className="bg-white border-[6px] border-black p-6 flex flex-col items-center justify-center text-center group shadow-[6px_6px_0px_#000]"
                   >
                     <Cpu className="w-12 h-12 text-spidey-blue mb-4 group-hover:text-spidey-red transition-colors" />
                     <span className="text-lg font-comic uppercase tracking-tight text-zinc-900">{skill}</span>
                   </motion.div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}

