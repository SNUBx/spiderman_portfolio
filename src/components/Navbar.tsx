import { motion, AnimatePresence } from 'motion/react';
import { Zap, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  onThemeToggle: () => void;
  currentTheme: 'classic' | 'symbiote';
}

export default function Navbar({ onThemeToggle, currentTheme }: NavbarProps) {
  const navItems = [
    { name: 'Missions', href: '#projects' },
    { name: 'Identity', href: '#about' },
    { name: 'Snapshots', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6 md:p-8 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-start justify-between pointer-events-auto">
        
        <motion.a 
          href="#"
          className="flex items-center gap-0 group"
          whileHover={{ scale: 1.05 }}
        >
          <div className="w-16 h-16 bg-white border-[4px] border-black flex items-center justify-center relative overflow-hidden group-hover:rotate-6 transition-transform shadow-[6px_6px_0px_#E62429]">
             <div className="absolute inset-0 halftone opacity-20" />
             <div className="w-10 h-10 bg-spidey-red rounded-full flex items-center justify-center border-[3px] border-black relative overflow-hidden transition-colors duration-500">
                <div className="absolute left-[2px] w-3 h-10 bg-white rotate-12 -translate-y-2"></div>
                <div className="absolute right-[2px] w-3 h-10 bg-white -rotate-12 -translate-y-2"></div>
             </div>
          </div>
          <div className="bg-black text-white px-5 py-2 font-comic text-2xl italic hidden sm:block rotate-[-2deg] -translate-x-3 border-[4px] border-black shadow-[4px_4px_0px_var(--theme-primary)]">
             P. PARKER
          </div>
        </motion.a>

        <div className="flex gap-3">
          {navItems.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.href}
              className={`hidden md:flex bg-white border-[3px] border-black px-4 py-1.5 font-comic text-xl uppercase hover:bg-spidey-red hover:text-white transition-all shadow-[4px_4px_0px_#005A9C] rotate-${i % 2 === 0 ? '1' : '-1'}`}
              whileHover={{ y: -3, scale: 1.1 }}
            >
              {item.name}
            </motion.a>
          ))}
          
          <motion.button 
            onClick={onThemeToggle}
            whileHover={{ scale: 1.1, rotate: 12 }}
            whileTap={{ scale: 0.9, rotate: -12 }}
            className={`p-3 border-[3px] border-black comic-panel rotate-3 shadow-[5px_5px_0px_#000] relative overflow-hidden ${currentTheme === 'classic' ? 'bg-yellow-400' : 'bg-purple-900 text-white'}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTheme}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {currentTheme === 'classic' ? <Zap className="w-6 h-6 fill-current" /> : <Moon className="w-6 h-6 fill-current" />}
              </motion.div>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
