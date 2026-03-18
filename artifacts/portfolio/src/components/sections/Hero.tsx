import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDown, Download, ChevronRight } from "lucide-react";
import { ParticleBackground } from "@/components/ParticleBackground";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <ParticleBackground />
      
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <span className="text-primary font-mono font-medium tracking-wider mb-4 block">
            Welcome to my digital space
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-foreground leading-[1.1] mb-6 tracking-tight"
        >
          Hi, I'm <span className="text-gradient">Prajesh</span><br />
          Kasodiya.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-2xl md:text-4xl font-display font-semibold text-muted-foreground mb-6 h-[40px] md:h-[48px]"
        >
          <TypeAnimation
            sequence={[
              "Flutter Developer",
              2000,
              "Real-time Systems Engineer",
              2000,
              "eCommerce App Specialist",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-foreground"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="max-w-2xl text-lg text-muted-foreground mb-10 leading-relaxed"
        >
          Building scalable mobile applications with real-time data, clean architecture, and high performance. I transform complex problems into elegant, user-centric mobile experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#projects"
            className="premium-glow inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold bg-foreground text-background hover:scale-105 transition-all duration-300"
          >
            View Projects <ChevronRight size={18} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold glass-card hover:bg-white/10 transition-all duration-300"
          >
            Contact Me
          </a>
          <button
            onClick={() => alert("Resume download would trigger here.")}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-primary hover:text-accent-2 transition-colors duration-300"
          >
            <Download size={18} /> Resume
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
