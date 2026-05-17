import { Github, Twitter, Instagram, Camera } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="pt-64 pb-24 px-6 relative">
      {/* City Skyline Background Silhoutte */}
      <div className="absolute bottom-0 left-0 w-full h-64 overflow-hidden" style={{ backgroundColor: 'var(--theme-shadow)' }}>
         <div className="absolute inset-0 halftone opacity-10" />
         <div className="flex items-end justify-around gap-4 h-full px-12">
            {Array.from({ length: 20 }).map((_, i) => (
               <div 
                 key={i} 
                 className="bg-black border-t-4 border-white/5" 
                 style={{ 
                   width: `${Math.random() * 100 + 40}px`, 
                   height: `${Math.random() * 150 + 50}px` 
                 }} 
               />
            ))}
         </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-[10px] border-black p-0 group overflow-hidden" style={{ backgroundColor: 'var(--theme-panel-bg)', borderColor: 'var(--theme-shadow)', boxShadow: '20px 20px 0px var(--theme-shadow)' }}>
          
          {/* Panel 1: Call to Action */}
          <div className="lg:col-span-8 p-16 border-b-[10px] lg:border-b-0 lg:border-r-[10px] flex flex-col justify-center relative" style={{ backgroundColor: 'var(--theme-panel-bg)', borderColor: 'var(--theme-shadow)' }}>
             <div className="absolute -top-12 left-12 bg-yellow-400 text-black px-12 py-4 font-comic text-5xl border-[6px] border-black rotate-[-2deg] shadow-xl">
                CONTACT ME!
             </div>
             
             <h2 className="text-7xl font-comic mb-8 uppercase leading-none mt-8" style={{ color: 'var(--theme-text)' }}>
               NEED A WEB-SLINGER FOR YOUR <span className="text-spidey-red">NEXT PROJECT?</span>
             </h2>
             
             <p className="text-3xl font-marker mb-12 italic leading-tight" style={{ color: 'var(--theme-text)', opacity: 0.6 }}>
               "Drop a signal, send a tracer, or just scream loudly from a rooftop. I'll find you."
             </p>
             
             <div className="flex flex-wrap gap-8">
               <button className="bg-spidey-red text-white p-8 comic-panel font-comic text-4xl hover:scale-105 transition-transform">
                 SEND THE SIGNAL
               </button>
               
               <div className="flex gap-4 items-center">
                  {[
                    { icon: Github, link: "#" /* placeholder: "https://github.com/your-username" */ },
                    { icon: Twitter, link: "#" /* placeholder: "https://twitter.com/your-username" */ },
                    { icon: Instagram, link: "#" /* placeholder: "https://instagram.com/your-username" */ }
                  ].map((item, i) => (
                    <a key={i} href={item.link} className="w-20 h-20 bg-white border-[6px] border-black flex items-center justify-center hover:bg-spidey-blue hover:text-white transition-all shadow-[8px_8px_0px_var(--theme-shadow)]" style={{ backgroundColor: 'var(--theme-panel-bg)', color: 'var(--theme-text)', borderColor: 'var(--theme-shadow)' }}>
                      <item.icon className="w-10 h-10" />
                    </a>
                  ))}
               </div>
             </div>
          </div>

          {/* Panel 2: Links / Info */}
          <div className="lg:col-span-4 p-16 bg-spidey-blue text-white relative">
             <div className="absolute inset-0 halftone opacity-20" />
             
             <div className="relative z-10 space-y-16">
                <div>
                   <h3 className="text-4xl font-comic mb-8 underline decoration-white/20">QUICK LINKS</h3>
                   <ul className="space-y-6 font-comic text-3xl italic tracking-widest text-white/80">
                     <li><a href="#projects" className="hover:text-white hover:translate-x-4 transition-all block">MISSIONS</a></li>
                     <li><a href="#about" className="hover:text-white hover:translate-x-4 transition-all block">IDENTITY</a></li>
                     <li><a href="#blog" className="hover:text-white hover:translate-x-4 transition-all block">SNAPSHOTS</a></li>
                   </ul>
                </div>

                <div className="comic-panel p-8 rotate-3 border-[6px]">
                   <h4 className="text-3xl font-comic mb-2 text-spidey-red">REMEMBER:</h4>
                   <p className="text-xl font-marker italic">"With great code... wait, how does it go again?"</p>
                </div>
             </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col sm:flex-row justify-between items-center gap-12 text-zinc-400 font-comic text-2xl uppercase">
          <p>© {new Date().getFullYear()} PETER PARKER. ALL RIGHTS RESERVED BY SONY... JK.</p>
          <div className="flex items-center gap-4 text-spidey-red">
             <Camera className="w-10 h-10" />
             <span>SHOT ON SONY A7R IV</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
