import Hero from "@/components/hero";
import PortfolioGrid from "@/components/portfolio-grid";
import Experience from "@/components/experience";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans selection:bg-accent selection:text-accent-foreground">
      {/* Navigation - Simplified */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="font-serif font-bold text-xl tracking-tight text-primary">
          <span className="text-accent-foreground">B</span>harath Chari.
        </div>
        {/* Removed links as requested */}
      </nav>

      <Hero />
      <PortfolioGrid />
      <Experience />

      {/* Footer / Contact */}
      <footer className="bg-primary text-primary-foreground py-20 px-4 md:px-8">
        <div className="container max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-serif font-bold">Let's build something great.</h2>
          <p className="text-primary-foreground/70 max-w-xl mx-auto text-lg font-light">
            I'm open to new Product Marketing leadership opportunities in the Data and AI space. If you're looking for an experienced leader who bridges the gap between technical products and the market through high impact GTM and messaging, let's chat.
          </p>
          
          <div className="flex justify-center gap-6 pt-8">
            <a href="mailto:bharathchari@gmail.com" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
              <Mail className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/bharath-chari" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
          
          <div className="pt-20 text-sm text-primary-foreground/40 font-mono">
            © 2026 Bharath Chari.
          </div>
        </div>
      </footer>
    </main>
  );
}
