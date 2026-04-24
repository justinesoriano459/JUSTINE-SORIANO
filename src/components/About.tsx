import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="relative inline-block mb-12">
            <div className="w-80 h-[500px] bg-accent/10 rounded-3xl transform rotate-3 absolute inset-0 -z-10" />
            <img 
              src="https://picsum.photos/seed/justine/800/1200" 
              alt="Justine Soriano" 
              className="w-80 h-[500px] object-cover rounded-3xl grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 bg-accent text-black p-6 rounded-2xl shadow-2xl">
              <span className="text-4xl font-display font-bold">5+</span>
              <p className="text-xs font-bold leading-tight uppercase">Years of <br />Experience</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-accent font-display font-bold tracking-widest text-sm uppercase mb-6 block">
            ABOUT THE ARTIST
          </span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-none">
            I BRING <span className="text-accent">IMAGINATION</span> TO LIFE.
          </h2>
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-light">
            <p>
              Hi, I'm Justine Soriano, a 3D artist with a deep passion for digital craftsmanship. 
              My work exists at the intersection of technical precision and artistic vision.
            </p>
            <p>
              Whether it's the subtle grain of a wooden floor in an interior render or the complex 
              mechanical rigging of a product visualization, I am obsessed with the details that 
              make a digital space feel alive.
            </p>
            <div className="pt-8 grid grid-cols-2 gap-8">
              <div>
                <p className="text-white font-bold mb-2">Services</p>
                <ul className="text-sm space-y-1">
                  <li>• Interior Rendering</li>
                  <li>• Character Sculpting</li>
                  <li>• Product Commercials</li>
                  <li>• Asset Production</li>
                </ul>
              </div>
              <div>
                <p className="text-white font-bold mb-2">Software</p>
                <ul className="text-sm space-y-1">
                  <li>• Blender / Octane</li>
                  <li>• Cinema 4D</li>
                  <li>• Substance Painter</li>
                  <li>• Unreal Engine 5</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Background text */}
      <h3 className="absolute -bottom-10 left-0 text-[15rem] font-bold text-white/[0.02] tracking-tighter select-none pointer-events-none">
        JUSTINE SORIANO
      </h3>
    </section>
  );
}
