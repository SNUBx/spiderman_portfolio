import { motion } from 'motion/react';
import { BLOG_POSTS } from '../constants';
import { Newspaper, ChevronRight, Camera, Search } from 'lucide-react';

export default function Blog() {
  return (
    <section id="blog" className="py-32 px-6 relative overflow-hidden">
       <div className="absolute inset-0 halftone pointer-events-none" />
       
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="relative">
            <div className="absolute -top-12 left-0 text-white px-6 py-2 font-comic text-2xl rotate-[-2deg]" style={{ backgroundColor: 'var(--theme-shadow)' }}>
              EXCLUSIVE!
            </div>
            <h2 className="text-8xl italic font-black uppercase leading-none" style={{ color: 'var(--theme-text)' }}>
              BUGLE <span className="text-spidey-red">SNAPSHOTS</span>
            </h2>
          </div>
          <div className="flex gap-4">
             <div className="comic-panel bg-white p-4 rotate-3">
                <Camera className="w-12 h-12 text-spidey-blue" />
             </div>
             <div className="comic-panel bg-black text-white p-4 -rotate-2">
                <Search className="w-12 h-12" />
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {BLOG_POSTS.map((post, i) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="comic-panel p-0 group cursor-pointer overflow-hidden bg-white"
            >
              <div className="flex flex-col sm:flex-row h-full">
                <div className="w-full sm:w-48 bg-zinc-100 flex flex-col items-center justify-center border-b-4 sm:border-b-0 sm:border-r-4 border-black shrink-0 relative overflow-hidden">
                   <div className="absolute inset-0 halftone opacity-20" />
                   <Newspaper className="w-16 h-16 text-zinc-300 group-hover:text-spidey-red transition-colors relative z-10" />
                   <div className="mt-4 font-comic text-zinc-400 group-hover:text-black transition-colors relative z-10 text-xl">
                      PAGE {i + 1}
                   </div>
                </div>
                
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <span className="font-comic text-2xl" style={{ color: 'var(--theme-text)', opacity: 0.4 }}>{post.date}</span>
                    <span className="bg-spidey-blue text-white font-comic text-xl px-4 py-1 border-2 border-black rotate-3">
                      {post.category}
                    </span>
                  </div>
                  
                  <h3 className="text-4xl font-comic uppercase mb-6 group-hover:text-spidey-red transition-colors flex items-center gap-4 leading-tight" style={{ color: 'var(--theme-text)' }}>
                    {post.title}
                  </h3>
                  
                  <p className="text-xl font-bold italic leading-tight max-w-2xl line-clamp-3 mb-8 flex-1" style={{ color: 'var(--theme-text)', opacity: 0.7 }}>
                    "{post.excerpt}"
                  </p>

                  <div className="flex justify-end">
                     <div className="bg-black text-white px-6 py-2 font-comic text-2xl rotate-[-1deg] group-hover:bg-spidey-red transition-colors">
                        READ MORE →
                     </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-24 text-center">
          <motion.button 
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="bg-[#ffff00] border-[6px] border-black px-16 py-8 font-comic text-5xl italic uppercase shadow-[15px_15px_0px_#000] hover:shadow-[10px_10px_0px_#000] transition-all"
          >
            ORDER THE LATEST ISSUE
          </motion.button>
        </div>
      </div>
    </section>
  );
}

