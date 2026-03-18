import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      role: "Software Engineer",
      company: "Magneto IT Solutions",
      period: "2023 - Present",
      description: "Leading development of scalable Flutter applications for enterprise eCommerce clients. Integrating complex Shopify Storefront APIs and architecting real-time features. Mentoring junior developers on Clean Architecture principles.",
      tech: ["Flutter", "Shopify API", "GraphQL", "GetX"]
    },
    {
      role: "Jr. Software Engineer",
      company: "Bytes Technolab",
      period: "2022 - 2023",
      description: "Began professional Flutter career. Developed and maintained multiple production applications. Implemented Firebase services including Firestore, Auth, and Cloud Messaging. Integrated third-party REST APIs and managed app deployment lifecycles.",
      tech: ["Flutter", "Firebase", "REST APIs", "Provider"]
    }
  ];

  return (
    <section id="experience" className="py-24">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            <span className="text-primary font-mono text-xl mr-2">04.</span> Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full"></div>
        </motion.div>

        <div className="relative border-l border-white/10 ml-4 md:ml-0">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="mb-12 ml-8 relative group"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full bg-card border-2 border-primary group-hover:bg-primary transition-colors flex items-center justify-center">
                <Briefcase size={10} className="text-transparent group-hover:text-background transition-colors" />
              </div>

              <div className="glass-card p-6 md:p-8 rounded-2xl hover:bg-white/[0.04] transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                    <h4 className="text-primary font-medium">{exp.company}</h4>
                  </div>
                  <span className="text-sm font-mono text-muted-foreground bg-white/5 px-3 py-1 rounded-full self-start md:self-auto">
                    {exp.period}
                  </span>
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map(t => (
                    <span key={t} className="text-xs font-mono text-accent-2 px-2 py-1 rounded bg-accent-2/10">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
