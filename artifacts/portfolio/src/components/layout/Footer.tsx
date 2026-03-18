import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-8 bg-[#0A0F1E] border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="text-muted-foreground text-sm font-mono">
          Built with <span className="text-primary hover:text-accent-2 transition-colors cursor-help" title="Just kidding, it's React 😉">Flutter ♥</span>
        </div>
        
        <div className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} Prajesh Kasodiya. All rights reserved.
        </div>
        
        <button 
          onClick={scrollToTop}
          className="p-2 bg-white/5 hover:bg-primary text-muted-foreground hover:text-white rounded-full transition-all border border-white/10"
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} />
        </button>
        
      </div>
    </footer>
  );
}
