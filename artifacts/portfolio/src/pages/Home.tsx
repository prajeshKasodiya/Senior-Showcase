import { useState } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { RealtimeDemo } from "@/components/sections/RealtimeDemo";
import { CodeShowcase } from "@/components/sections/CodeShowcase";
import { Impact } from "@/components/sections/Impact";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <CustomCursor />
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <CaseStudy />
          <RealtimeDemo />
          <CodeShowcase />
          <Impact />
          <Experience />
          <Contact />
          <Footer />
        </main>
      )}
    </>
  );
}
