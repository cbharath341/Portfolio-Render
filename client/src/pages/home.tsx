import Hero from "@/components/hero";
import PortfolioGrid from "@/components/portfolio-grid";
import Experience from "@/components/experience";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Twitter } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans selection:bg-accent selection:text-accent-foreground">
      {/* Navigation Placeholder (could be a component later) */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="font-serif font-bold text-xl tracking-tight text-primary">
          <span className="text-accent-foreground">M</span>arketer.
        </div>
        <div className="flex items-center gap-6">
          <a href="#work" className="text-sm font-medium hover:text-primary transition-colors hidden sm:block">Work</a>
          <a href="#about" className="text-sm font-medium hover:text-primary transition-colors hidden sm:block">About</a>
          <Button size="sm" className="rounded-full">Get in Touch</Button>
        </div>
      </nav>

      <Hero />
      <PortfolioGrid />
      <Experience />

      {/* Footer / Contact */}
      <footer className="bg-primary text-primary-foreground py-20 px-4 md:px-8">
        <div className="container max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-serif font-bold">Let's build something great.</h2>
          <p className="text-primary-foreground/70 max-w-xl mx-auto text-lg font-light">
            I'm currently open to new opportunities in Product Marketing. 
            If you're looking for someone who bridges the gap between product and people, let's chat.
          </p>
          
          <div className="flex justify-center gap-6 pt-8">
            <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
              <Mail className="w-6 h-6" />
            </a>
            <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
              <Twitter className="w-6 h-6" />
            </a>
          </div>
          
          <div className="pt-20 text-sm text-primary-foreground/40 font-mono">
            © 2024 Product Marketing Portfolio. Built with Replit.
          </div>
        </div>
      </footer>
    </main>
  );
}
