import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Github, Linkedin, Send, CheckCircle } from "lucide-react";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");
  const email = "prajesh.kasodiya@example.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    // Simulate API call
    setTimeout(() => {
      setFormStatus("success");
      setTimeout(() => setFormStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-accent-2/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            <span className="text-primary font-mono text-xl mr-2">05.</span> Get In Touch
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Whether you have a project in mind or just want to chat about Flutter architecture, feel free to reach out.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 space-y-8"
          >
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-foreground mb-6">Direct Connect</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 block">Email</label>
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-white/5">
                    <span className="text-foreground text-sm sm:text-base truncate">{email}</span>
                    <button 
                      onClick={handleCopyEmail}
                      className="p-2 hover:bg-white/10 rounded text-primary transition-colors"
                      aria-label="Copy email"
                    >
                      {copied ? <CheckCircle size={18} /> : <Copy size={18} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 block">Socials</label>
                  <div className="flex gap-4">
                    <a href="#" className="p-3 bg-background rounded-lg border border-white/5 text-foreground hover:text-primary hover:border-primary/50 transition-all group">
                      <Github size={20} className="group-hover:scale-110 transition-transform" />
                    </a>
                    <a href="#" className="p-3 bg-background rounded-lg border border-white/5 text-foreground hover:text-[#0077B5] hover:border-[#0077B5]/50 transition-all group">
                      <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2 sm:col-span-1">
                  <label className="text-sm text-muted-foreground mb-2 block">Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="text-sm text-muted-foreground mb-2 block">Email</label>
                  <input 
                    type="email" 
                    required
                    className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Message</label>
                <textarea 
                  required
                  rows={5}
                  className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              
              <button 
                type="submit"
                disabled={formStatus !== "idle"}
                className="premium-glow bg-foreground text-background font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-all disabled:opacity-70 disabled:hover:scale-100"
              >
                {formStatus === "idle" && <><Send size={18} /> Send Message</>}
                {formStatus === "submitting" && "Sending..."}
                {formStatus === "success" && <><CheckCircle size={18} /> Sent Successfully</>}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
