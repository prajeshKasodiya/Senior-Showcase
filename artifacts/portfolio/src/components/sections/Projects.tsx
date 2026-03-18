import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ExternalLink, X, Zap } from "lucide-react";

type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  image: string;
  highlight?: boolean;
};

const projects: Project[] = [
  {
    id: "snapjob",
    title: "SnapJob",
    tagline: "Real-Time Job Matching Platform",
    description: "A lightning-fast real-time job platform built with Flutter. Features live job feeds, instant notifications, and real-time bidding using WebSockets. Solved the 30+ second delay inherent in traditional HTTP polling architectures, bringing updates down to <500ms.",
    tech: ["Flutter", "WebSocket", "Firebase RTDB", "GetX"],
    image: "proj-snapjob.png",
    highlight: true,
  },
  {
    id: "mobify",
    title: "MobifyBuilder",
    tagline: "Dynamic Shopify eCommerce Builder",
    description: "A Flutter-based mobile app builder integrated seamlessly with the Shopify Storefront API. Enables merchants to create custom eCommerce experiences on the fly with dynamic UI rendering.",
    tech: ["Flutter", "Shopify API", "GraphQL", "Firebase"],
    image: "proj-mobify.png",
  },
  {
    id: "kgk",
    title: "KGK Jewellery App",
    tagline: "Premium Customization Platform",
    description: "A high-end application for KGK Group enabling intricate jewellery customization. Focuses heavily on premium UI/UX, custom animations, and complex state management for the 3D viewer logic.",
    tech: ["Flutter", "REST API", "Custom Animations"],
    image: "proj-kgk.png",
  },
  {
    id: "healthy",
    title: "Healthy Planet",
    tagline: "Large-Scale eCommerce",
    description: "Comprehensive eCommerce app serving the Canadian health products market. Handles massive product catalogs, complex cart logic, and integrates with Magento backend.",
    tech: ["Flutter", "Magento API", "SQLite"],
    image: "proj-healthy.png",
  },
  {
    id: "saff",
    title: "SAFF Sports Store",
    tagline: "Sports eCommerce Application",
    description: "Feature-rich sports eCommerce app with product catalog, cart, and robust order management systems. Optimized for offline-first capabilities using Hive.",
    tech: ["Flutter", "Firebase", "Hive"],
    image: "proj-saff.png",
  }
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            <span className="text-primary font-mono text-xl mr-2">03.</span> Featured Work
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`group glass-card rounded-2xl overflow-hidden flex flex-col cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 ${
                project.highlight ? "md:col-span-2 lg:col-span-2 ring-1 ring-primary/50" : ""
              }`}
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  src={`${import.meta.env.BASE_URL}images/${project.image}`}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                {project.highlight && (
                  <div className="absolute top-4 left-4 z-20 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Zap size={14} /> Highlight
                  </div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-accent-2 font-mono mb-4">{project.tagline}</p>
                <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.slice(0, 3).map(t => (
                    <span key={t} className="text-xs font-mono px-2 py-1 rounded bg-white/5 text-muted-foreground">
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 3 && <span className="text-xs px-2 py-1 text-muted-foreground">+{project.tech.length - 3}</span>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 50, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-white/10 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col"
            >
              <div className="relative h-64 md:h-80 shrink-0">
                <img 
                  src={`${import.meta.env.BASE_URL}images/${selectedProject.image}`}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-background/50 hover:bg-primary backdrop-blur text-white rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-8 md:p-12">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
                      {selectedProject.title}
                    </h2>
                    <p className="text-primary font-mono">{selectedProject.tagline}</p>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm transition-colors">
                    View Live <ExternalLink size={16} />
                  </button>
                </div>
                
                <h4 className="text-xl font-bold text-foreground mb-4">Overview</h4>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  {selectedProject.description}
                </p>

                <h4 className="text-xl font-bold text-foreground mb-4">Technologies Used</h4>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.tech.map(t => (
                    <span key={t} className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
