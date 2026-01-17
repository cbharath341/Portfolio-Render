import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, FileText, BarChart3, Image as ImageIcon } from "lucide-react";

// Mock Data
const projects = [
  {
    id: 1,
    title: "Enterprise SaaS Launch",
    category: "Campaigns",
    description: "End-to-end GTM strategy for a new B2B analytics platform, resulting in 500+ demos booked in month one.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    tags: ["GTM Strategy", "Email Marketing", "Webinar"],
    link: "#"
  },
  {
    id: 2,
    title: "The Future of Fintech",
    category: "Blogs",
    description: "Long-form thought leadership piece exploring AI in financial services. Featured in industry newsletters.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800",
    tags: ["Content Writing", "SEO", "Thought Leadership"],
    link: "#"
  },
  {
    id: 3,
    title: "Product Demo Video Script",
    category: "Assets",
    description: "Scriptwriting and storyboard direction for a 2-minute explainer video that increased conversion by 15%.",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800",
    tags: ["Video Production", "Copywriting"],
    link: "#"
  },
  {
    id: 4,
    title: "Q4 Growth Campaign",
    category: "Campaigns",
    description: "Integrated multi-channel campaign focusing on customer retention and upsell opportunities.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    tags: ["Retention", "Social Media", "Analytics"],
    link: "#"
  },
  {
    id: 5,
    title: "Sales Enablement Deck",
    category: "Assets",
    description: "Comprehensive pitch deck and battle cards for the enterprise sales team.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800",
    tags: ["Sales Enablement", "Design", "B2B"],
    link: "#"
  },
  {
    id: 6,
    title: "UX Case Study: Onboarding",
    category: "Webpages",
    description: "Redesigned the user onboarding flow to reduce churn by 20% within the first 7 days.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    tags: ["UX Copy", "Web Design", "CRO"],
    link: "#"
  }
];

const categories = ["All", "Campaigns", "Blogs", "Assets", "Webpages"];

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section className="py-24 bg-secondary/30 px-4 md:px-8" id="work">
      <div className="container max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Selected Work</h2>
            <p className="text-muted-foreground max-w-md">
              A curated collection of my most impactful projects across product marketing, content strategy, and brand development.
            </p>
          </div>
          
          <Tabs defaultValue="All" className="w-full md:w-auto" onValueChange={setActiveCategory}>
            <TabsList className="bg-background/50 border border-border/50 p-1 h-auto flex-wrap justify-start">
              {categories.map((cat) => (
                <TabsTrigger 
                  key={cat} 
                  value={cat}
                  className="rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="group h-full overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 bg-card">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <ExternalLink className="text-white w-8 h-8 drop-shadow-md" />
                    </div>
                  </div>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="secondary" className="font-normal text-xs uppercase tracking-wider bg-secondary text-primary hover:bg-secondary/80">
                        {project.category}
                      </Badge>
                    </div>
                    <CardTitle className="font-serif text-xl leading-tight group-hover:text-primary/80 transition-colors">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <CardDescription className="text-base font-light text-muted-foreground line-clamp-3">
                      {project.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="pt-0 flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded-md">
                        #{tag}
                      </span>
                    ))}
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
