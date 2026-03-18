import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wifi, MapPin, DollarSign, Clock } from "lucide-react";

type Job = {
  id: number;
  title: string;
  company: string;
  location: string;
  price: string;
  time: string;
};

const DUMMY_JOBS = [
  { title: "Urgent Delivery", company: "FastLogistics", location: "Downtown Core", price: "$45" },
  { title: "Package Pickup", company: "PrimeExpress", location: "Westside Hub", price: "$28" },
  { title: "Document Courier", company: "LegalDocs Inc", location: "Financial Dist.", price: "$60" },
  { title: "Food Catering", company: "EatsApp", location: "North Ave", price: "$15" },
];

export function RealtimeDemo() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [connected, setConnected] = useState(true);

  useEffect(() => {
    // Initial jobs
    setJobs([
      { id: Date.now(), title: "Standard Delivery", company: "LocalShip", location: "East End", price: "$22", time: "Just now" }
    ]);

    const interval = setInterval(() => {
      setConnected(prev => {
        // Randomly simulate connection drops
        if (Math.random() > 0.9) return false;
        if (!prev) return true;
        return true;
      });
    }, 5000);

    const jobInterval = setInterval(() => {
      if (!connected) return;
      
      const template = DUMMY_JOBS[Math.floor(Math.random() * DUMMY_JOBS.length)];
      const newJob: Job = {
        id: Date.now(),
        ...template,
        time: "Just now"
      };

      setJobs(prev => {
        const updated = [newJob, ...prev];
        return updated.slice(0, 4); // Keep only latest 4
      });
    }, 3500);

    return () => {
      clearInterval(interval);
      clearInterval(jobInterval);
    };
  }, [connected]);

  return (
    <section className="py-24 bg-[#0D1425]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
            Experiencing Zero Latency
          </h2>
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            This simulation demonstrates the behavior of the SnapJob real-time architecture. New data streams in without page reloads, utilizing WebSocket connections.
          </p>
          <div className="space-y-4 text-sm text-muted-foreground font-mono">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">1</div>
              <p>Connection established via wss:// api.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">2</div>
              <p>State managed with GetX reactive streams.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">3</div>
              <p>Optimistic UI renders instantly.</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-[#0A0F1E] rounded-3xl border border-white/10 shadow-2xl overflow-hidden h-[500px] flex flex-col"
        >
          {/* App Header Simulation */}
          <div className="bg-card p-4 border-b border-white/5 flex items-center justify-between z-10 shrink-0">
            <div className="font-bold text-lg font-display text-foreground">Live Feed</div>
            <div className="flex items-center gap-2 text-xs font-mono bg-white/5 px-3 py-1.5 rounded-full">
              {connected ? (
                <>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-green-400">Connected</span>
                  <Wifi size={12} className="text-green-400" />
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  <span className="text-red-400">Reconnecting...</span>
                </>
              )}
            </div>
          </div>

          {/* Feed */}
          <div className="flex-1 p-4 overflow-hidden relative bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background">
            <AnimatePresence mode="popLayout">
              {jobs.map((job) => (
                <motion.div
                  key={job.id}
                  layout
                  initial={{ opacity: 0, y: -50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="mb-3 bg-card border border-white/5 p-4 rounded-xl shadow-lg"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="font-bold text-foreground text-base">{job.title}</h5>
                    <span className="text-primary font-bold">{job.price}</span>
                  </div>
                  <div className="text-xs text-muted-foreground space-y-1 mb-3">
                    <div className="flex items-center gap-1"><MapPin size={12}/> {job.location}</div>
                    <div className="flex items-center gap-1 text-accent-2"><Clock size={12}/> {job.time}</div>
                  </div>
                  <button className="w-full py-2 rounded-lg bg-white/5 hover:bg-primary/20 text-primary text-sm font-semibold transition-colors">
                    Accept Job
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Fade out bottom */}
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#0A0F1E] to-transparent pointer-events-none"></div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
