import { motion } from 'motion/react';
import { Mail, Instagram, Linkedin, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-10 leading-none">
              READY TO <br />
              <span className="text-accent underline decoration-white/10">COLLABORATE?</span>
            </h2>
            <div className="space-y-8">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all">
                  <Mail />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-mono mb-1">Email me at</p>
                  <p className="text-xl font-display font-medium">justinesoriano459@gmail.com</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                {[
                  { icon: <Instagram />, label: "IG" },
                  { icon: <Linkedin />, label: "IN" },
                  { icon: <ArrowUpRight />, label: "BE" }
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ y: -5 }}
                    className="w-14 h-14 rounded-2xl bg-[#0a0a0a] border border-white/10 flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 h-min glow-accent">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-gray-500">Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-gray-500">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-gray-500">Message</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell me about your project..." 
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors resize-none"
                />
              </div>
              <button className="w-full bg-accent text-black font-display font-bold py-4 rounded-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
                SEND MESSAGE <ArrowUpRight size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
