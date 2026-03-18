import { motion } from "framer-motion";
import { AlertCircle, Lightbulb, Network, AlertTriangle, CheckCircle2, TrendingUp } from "lucide-react";

export function CaseStudy() {
  const steps = [
    {
      title: "The Problem",
      icon: AlertCircle,
      color: "text-red-400",
      content: "Traditional job applications relied on HTTP polling, resulting in 30+ second delays for job updates. In a competitive market, drivers were missing out on lucrative opportunities because the data was stale by the time they refreshed.",
    },
    {
      title: "The Approach",
      icon: Lightbulb,
      color: "text-yellow-400",
      content: "Shifted the paradigm entirely by designing a WebSocket-first architecture. Paired with optimistic UI updates, the app would feel instant, acting on localized data while confirming with the server asynchronously.",
    },
    {
      title: "Architecture",
      icon: Network,
      color: "text-blue-400",
      content: "Implemented a strict Clean Architecture flow: UI Layer → GetX Controller → UseCase → Repository → WebSocket Service → Firebase. This decoupled the UI from the messy socket event handling.",
    },
    {
      title: "Challenges",
      icon: AlertTriangle,
      color: "text-orange-400",
      content: "Mobile connections drop frequently. Managing socket state across tunnels, handling rapid reconnections without memory leaks, and maintaining local data consistency against the remote source of truth was complex.",
    },
    {
      title: "The Solution",
      icon: CheckCircle2,
      color: "text-green-400",
      content: "Developed a custom resilient socket manager with exponential backoff for reconnections. Integrated Hive for rapid local caching so the UI never blocked while waiting for socket handshake.",
    },
    {
      title: "The Result",
      icon: TrendingUp,
      color: "text-primary",
      content: "Reduced job visibility latency to <500ms. Resulted in a 40% increase in user engagement (bids per session) and achieved 99.9% uptime on the client side without UI freezing.",
    }
  ];

  return (
    <section className="py-24 bg-[#0A0F1E] relative border-y border-white/5">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary opacity-20 blur-[100px]"></div>
      
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold font-mono tracking-widest uppercase mb-4 inline-block border border-primary/20">
            Deep Dive
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Case Study: SnapJob Real-Time
          </h2>
          <p className="text-lg text-muted-foreground">
            Architecting a zero-latency experience for a competitive gig-economy platform.
          </p>
        </motion.div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-card text-muted-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors group-hover:border-primary">
                <step.icon size={16} className={step.color} />
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:bg-white/[0.08]">
                <h4 className="font-bold text-lg text-foreground mb-2 flex items-center gap-2">
                  <span className="text-muted-foreground font-mono text-sm opacity-50">0{index + 1}.</span> 
                  {step.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.content}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
