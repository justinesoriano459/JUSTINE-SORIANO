import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';

const portfolioItems = [
  {
    title: "ARCHI | INTERIOR VISUALIZATION",
    category: "Architecture",
    image: "https://picsum.photos/seed/interior_3d/1200/800",
    description: "High-fidelity interior renders with realistic light play and material textures."
  },
  {
    title: "CHARACTER MODELING",
    category: "Character",
    image: "https://picsum.photos/seed/character_3d/1200/800",
    description: "Stylized and realistic 3D characters for gaming and cinematic experiences."
  },
  {
    title: "PRODUCT VISUALIZATION",
    category: "Product",
    image: "https://picsum.photos/seed/product_3d/1200/800",
    description: "Premium product presentation focusing on detail and commercial appeal."
  },
  {
    title: "3D MODELING",
    category: "Hard Surface",
    image: "https://picsum.photos/seed/modeling_3d/1200/800",
    description: "Precise hard-surface modeling and industrial design visualizations."
  },
  {
    title: "3D ANIMATION",
    category: "Motion",
    image: "https://picsum.photos/seed/animation_3d/1200/800",
    description: "Dynamic fluid simulations and cinematic camera movements."
  }
];

export default function WorkGrid() {
  return (
    <section id="work" className="py-24 px-6 md:px-12 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-7xl font-bold tracking-tighter mb-6 uppercase">
              SELECTED <span className="text-accent">PROJECTS</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              A curated collection of digital assets and visualizations created for clients and personal explorations. 
              Each piece represents a journey through light, shadow, and digital geometry.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
            <p className="text-xs font-mono text-gray-500 uppercase mb-1">Portfolio Stats</p>
            <p className="text-xl font-display font-bold">50+ PROJECTS</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl bg-[#111] border border-white/5 ${
                index === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.5] group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-accent text-xs font-mono tracking-widest uppercase mb-2">{item.category}</p>
                    <h3 className="text-2xl font-bold tracking-tight">{item.title}</h3>
                  </div>
                  <button className="p-2 border border-white/20 rounded-full hover:bg-accent hover:text-black transition-all">
                    <ExternalLink size={18} />
                  </button>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-y-0 translate-y-4 duration-500">
                  {item.description}
                </p>
                <div className="h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
