import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import heroImage from "@assets/generated_images/abstract_minimal_architectural_shapes.png";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-background px-4 md:px-8 py-20">
      <div className="container max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 z-10"
        >
          <div className="inline-block px-3 py-1 text-sm font-medium tracking-wide uppercase border border-primary/20 rounded-full text-primary/80 bg-secondary/50 backdrop-blur-sm">
            Product Marketing Leader
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] text-primary">
            Driving <span className="text-accent-foreground">$120M+</span> in pipeline through strategic storytelling.
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-lg leading-relaxed">
            I build go-to-market strategies and technical narratives that bridge the gap between complex platforms and revenue growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" asChild className="h-14 px-8 text-lg font-medium rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer">
              <a href="https://docs.google.com/document/d/1_OmB02-LnWHWtPSOxJAn-4XrNqT1rmYikP56L5r2s2w/edit?usp=sharing" target="_blank" rel="noopener noreferrer">
                Download Resume
                <Download className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild className="h-14 px-8 text-lg font-medium rounded-full border-2 border-primary/10 hover:bg-secondary/50 hover:border-primary/20 transition-all cursor-pointer">
              <a href="mailto:bharathchari@gmail.com">
                Get in Touch
                <Mail className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Visual Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative h-[600px] w-full hidden lg:block"
        >
          {/* Abstract Image container with masking */}
          <div className="absolute inset-0 rounded-[2rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700 ease-out">
            <img 
              src={heroImage} 
              alt="Abstract Architectural Form" 
              className="w-full h-full object-cover"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent mix-blend-multiply pointer-events-none" />
          </div>
          
          {/* Floating decorative elements - Resume Highlights */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
            className="absolute -bottom-8 -left-8 bg-card p-6 rounded-xl shadow-xl border border-border/50 max-w-xs z-20"
          >
            <p className="font-serif text-2xl font-bold text-primary mb-1">130+</p>
            <p className="text-sm text-muted-foreground">Sales opportunities generated in one quarter from new use cases.</p>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
            className="absolute top-12 -right-4 bg-card p-5 rounded-xl shadow-xl border border-border/50 max-w-[240px] z-20"
          >
            <p className="font-serif text-xl font-bold text-primary mb-1">32k+</p>
            <p className="text-sm text-muted-foreground">Web visitors driven via multi-channel campaigns.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
