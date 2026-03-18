import { motion } from "framer-motion";
import { Terminal, Code2, Database } from "lucide-react";

export function About() {
  const stats = [
    { label: "Experience", value: "2+ Years", icon: Terminal },
    { label: "Production Apps", value: "5+ Shipped", icon: Code2 },
    { label: "Specialty", value: "Real-time", icon: Database },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            <span className="text-primary font-mono text-xl mr-2">01.</span> About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              I am a self-taught Flutter developer with a deep passion for building mobile applications that not only look beautiful but perform flawlessly under heavy data loads.
            </p>
            <p>
              Over the past 2+ years, I've specialized in constructing robust eCommerce platforms and high-frequency real-time systems. My approach centers heavily on <span className="text-foreground font-medium">Clean Architecture</span> to ensure codebases remain scalable and maintainable as products grow.
            </p>
            <p>
              Whether it's integrating complex Shopify storefront APIs or building WebSocket-first architectures for instant data delivery, I thrive on engineering solutions to complex frontend challenges.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6">
              {stats.map((stat, i) => (
                <div key={i} className="glass-card p-4 rounded-xl flex flex-col items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-foreground text-lg">{stat.value}</div>
                    <div className="text-xs font-mono text-muted-foreground uppercase">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Decorative background for the image */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-accent-2/20 rounded-2xl blur-2xl -z-10"></div>
            
            <div className="relative rounded-2xl overflow-hidden glass-card border-white/10 group aspect-square max-w-md mx-auto">
              <img 
                src={`${import.meta.env.BASE_URL}images/avatar.png`} 
                alt="Prajesh Kasodiya Avatar" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E] via-transparent to-transparent opacity-80"></div>
              
              {/* Floating tech badge */}
              <div className="absolute bottom-6 left-6 right-6 glass-panel p-4 rounded-xl flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs font-mono text-primary uppercase">Current Focus</span>
                  <span className="font-semibold text-foreground">Flutter + WebSockets</span>
                </div>
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
