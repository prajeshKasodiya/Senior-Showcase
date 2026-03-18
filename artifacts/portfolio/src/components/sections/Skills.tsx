import { motion } from "framer-motion";
import { useState } from "react";

type SkillCategory = "Frontend" | "Backend & APIs" | "Real-time" | "Architecture" | "Database" | "Tools";

const skillData: Record<SkillCategory, string[]> = {
  "Frontend": ["Flutter", "Dart", "Responsive Design", "Adaptive UI", "Custom Widgets", "Animations", "Material/Cupertino"],
  "Backend & APIs": ["REST API", "GraphQL", "Shopify Storefront", "Firebase Functions", "JSON Parsing"],
  "Real-time": ["WebSockets", "Push Notifications", "Live Data Sync", "StreamBuilder"],
  "Architecture": ["Clean Architecture", "MVVM", "MVC", "Modular Structure", "GetX", "BLoC"],
  "Database": ["Firestore", "Realtime DB", "SQLite", "Hive", "Offline Support"],
  "Tools": ["Git", "Jira", "Postman", "Firebase Console", "Play Store", "App Store"]
};

export function Skills() {
  const [activeTab, setActiveTab] = useState<SkillCategory>("Frontend");
  const categories = Object.keys(skillData) as SkillCategory[];

  return (
    <section id="skills" className="py-24 bg-[#0D1425]/50 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col items-center text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            <span className="text-primary font-mono text-xl mr-2">02.</span> Technical Arsenal
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            A comprehensive overview of the tools and technologies I use to build scalable production applications.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          {/* Tabs */}
          <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible no-scrollbar pb-4 lg:pb-0 min-w-[200px] border-b lg:border-b-0 lg:border-l border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`text-left px-4 py-3 whitespace-nowrap lg:whitespace-normal font-mono text-sm transition-all relative ${
                  activeTab === cat ? "text-primary bg-primary/5" : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                }`}
              >
                {activeTab === cat && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 w-full h-0.5 lg:h-full lg:w-0.5 bg-primary"
                  />
                )}
                {cat}
              </button>
            ))}
          </div>

          {/* Skill Pills */}
          <div className="flex-1 min-h-[300px]">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              {skillData[activeTab].map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="px-5 py-2.5 rounded-full bg-card border border-white/10 text-foreground font-medium text-sm hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_15px_rgba(108,99,255,0.2)] transition-all cursor-default flex items-center gap-2"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-2"></div>
                  {skill}
                </motion.div>
              ))}
            </motion.div>
            
            {/* Visual Flair specific to active tab */}
            <div className="mt-12 p-6 glass-card rounded-2xl border border-white/5 flex items-center justify-between overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div>
                <h4 className="text-lg font-bold text-foreground mb-1">Level of Expertise</h4>
                <p className="text-sm text-muted-foreground">Production-ready implementation capability.</p>
              </div>
              <div className="w-16 h-16 rounded-full border-4 border-primary/20 flex items-center justify-center relative">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" className="text-primary" strokeDasharray="175" strokeDashoffset="20"></circle>
                </svg>
                <span className="font-mono text-sm font-bold">90%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
