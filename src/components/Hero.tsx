import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-20 overflow-hidden custom-grid">
      <div className="relative z-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent font-display font-bold tracking-widest text-sm uppercase mb-4 block">
            BASED IN PHILIPPINES
          </span>
          <h1 className="text-6xl md:text-9xl font-bold leading-tight tracking-tighter mb-8">
            CRAFTING <br />
            <span className="text-accent underline decoration-white/20 underline-offset-8">DIGITAL</span> DIMENSIONS
          </h1>
          <p className="text-gray-400 max-w-xl text-lg md:text-xl font-light leading-relaxed mb-10">
            Professional 3D Artist specializing in architectural visualization, 
            premium character modeling, and immersive product storytelling. 
            Transforming concepts into stunning high-fidelity realities.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#work"
              whileHover={{ x: 5 }}
              className="flex items-center gap-2 group text-white font-display font-bold text-lg"
            >
              VIEW MASTERPIECES 
              <ArrowRight className="text-accent group-hover:translate-x-2 transition-transform" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute -right-20 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px] pointer-events-none"
      />
      
      <div className="absolute bottom-12 right-12 hidden md:block">
        <div className="flex flex-col gap-4 text-xs font-mono text-gray-500 uppercase tracking-widest">
          <div className="flex justify-between w-48 border-b border-white/10 pb-2">
            <span>Specialty</span>
            <span className="text-white">3D Environment</span>
          </div>
          <div className="flex justify-between w-48 border-b border-white/10 pb-2">
            <span>Tools</span>
            <span className="text-white">Blender • C4D</span>
          </div>
          <div className="flex justify-between w-48 border-b border-white/10 pb-2">
            <span>Exp</span>
            <span className="text-white">5+ Years</span>
          </div>
        </div>
      </div>
    </section>
  );
}
