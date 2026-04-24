import { motion } from 'motion/react';

export default function Navigation() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-8 md:px-12 pointer-events-none"
    >
      <div className="pointer-events-auto">
        <a href="#" className="font-display font-bold text-xl tracking-tighter hover:text-accent transition-colors">
          JUSTINE SORIANO<span className="text-accent">.</span>
        </a>
      </div>
      
      <div className="hidden md:flex gap-8 pointer-events-auto bg-black/20 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
        <a href="#work" className="text-sm font-medium hover:text-accent transition-colors">WORK</a>
        <a href="#about" className="text-sm font-medium hover:text-accent transition-colors">ABOUT</a>
        <a href="#contact" className="text-sm font-medium hover:text-accent transition-colors">CONTACT</a>
      </div>

      <div className="pointer-events-auto">
        <a 
          href="#contact" 
          className="bg-accent text-black px-6 py-2 rounded-full font-display font-bold text-sm hover:scale-105 transition-transform"
        >
          LET'S TALK
        </a>
      </div>
    </motion.nav>
  );
}
