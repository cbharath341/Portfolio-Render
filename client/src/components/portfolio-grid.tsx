import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

import webinarShiftLeftImg from "@assets/stock_images/webinar_presentation_7dbdf25d.jpg";
import ebookImg from "@assets/stock_images/technical_diagram_fl_b768ca87.jpg";
import webinarAlbertsonsImg from "@assets/stock_images/professional_confere_c9ceca32.jpg";
import blogPipelinesImg from "@assets/stock_images/data_analytics_dashb_0f79846e.jpg";
import technicalBlogKafkaImg from "@assets/stock_images/modern_data_center_s_82943928.jpg";
import blogAIImg from "@assets/stock_images/futuristic_ai_brain__bbc16087.jpg";
import lightboardImg from "@assets/stock_images/video_production_set_49b03c36.jpg";
import flinkDemoImg from "@assets/stock_images/person_typing_on_key_4f096e14.jpg";
import fraudDetectionImg from "@assets/stock_images/abstract_network_con_4c50ac63.jpg";
import walmartImg from "@assets/stock_images/walmart_store_aisle__9216921e.jpg";

// Real Data
const projects = [
  {
    id: 1,
    title: "Shift Left: Data Products Webinar",
    category: "Webinars",
    description: "Moderated a high-impact session with Bill Inmon ('Father of the Data Warehouse') and Forrester on the shift to data products.",
    image: webinarShiftLeftImg,
    tags: ["Thought Leadership", "Data Strategy", "Moderation"],
    link: "https://www.confluent.io/resources/online-talk/shift-left-data-products/"
  },
  {
    id: 2,
    title: "Unlock Your Data's Potential",
    category: "Ebooks",
    description: "Authored and built out a comprehensive ebook on streaming data pipelines, serving as a key lead generation asset.",
    image: ebookImg,
    tags: ["Lead Gen", "Content Strategy", "Technical Writing"],
    link: "https://www.confluent.io/resources/ebook/unlock-your-datas-full-potential-with-streaming-data-pipelines/"
  },
  {
    id: 3,
    title: "Data Streaming in Action",
    category: "Webinars",
    description: "Co-hosted a customer success webinar with Albertsons and Forrester, showcasing real-world enterprise value.",
    image: webinarAlbertsonsImg,
    tags: ["Customer Stories", "Enterprise", "Retail"],
    link: "https://www.confluent.io/resources/online-talk/data-streaming-in-action/"
  },
  {
    id: 4,
    title: "The Reality of Data Pipelines",
    category: "Blogs",
    description: "Ghostwrote a strategic piece for product leadership on the challenges of traditional data pipelines.",
    image: blogPipelinesImg,
    tags: ["Ghostwriting", "Product Messaging", "Opinion"],
    link: "https://thenewstack.io/the-unfortunate-reality-about-data-pipelines/"
  },
  {
    id: 5,
    title: "Hosted Kafka vs. Fully Managed",
    category: "Technical Assets",
    description: "Technical blog co-authored to competitively position Confluent against self-hosted solutions. Drove significant pipeline.",
    image: technicalBlogKafkaImg,
    tags: ["Competitive Intel", "Technical Marketing", "Cloud"],
    link: "https://www.confluent.io/blog/hosted-apache-kafka-vs-fully-managed/"
  },
  {
    id: 6,
    title: "Data Integration & AI Strategy",
    category: "Blogs",
    description: "Authored piece for IBM on the critical role of data integration in successful AI implementations.",
    image: blogAIImg,
    tags: ["AI/ML", "Strategy", "IBM"],
    link: "https://www.ibm.com/blog/data-integration-the-vital-baking-ingredient-in-your-ai-strategy/"
  },
  {
    id: 7,
    title: "Apache Iceberg Lightboard",
    category: "Technical Assets",
    description: "Collaborated with DevRel to produce an educational lightboard video simplifying complex Apache Iceberg concepts.",
    image: lightboardImg,
    tags: ["Video Content", "DevRel", "Education"],
    link: "https://www.youtube.com/watch?v=TsmhRZElPvM&ab_channel=ConfluentDeveloper"
  },
  {
    id: 8,
    title: "Flink SQL CDC Demo",
    category: "Technical Assets",
    description: "Technical demo webinar showcasing how to ingest and transform Change Data Capture data using Flink SQL.",
    image: flinkDemoImg,
    tags: ["Demo", "Flink SQL", "Technical Deep Dive"],
    link: "https://www.confluent.io/resources/online-talk/flinksql-cdc/"
  },
  {
    id: 9,
    title: "Real-Time Fraud Detection",
    category: "Technical Assets",
    description: "Demo webinar on building modern data flows from Oracle to cloud databases for fraud detection.",
    image: fraudDetectionImg,
    tags: ["Solution Marketing", "Fraud Detection", "Oracle"],
    link: "https://www.confluent.io/resources/online-talk/how-to-build-modern-data-flows-for-real-time-fraud-detection-using-confluent/"
  },
  {
    id: 10,
    title: "Walmart Inventory Real-Time Reality",
    category: "Technical Assets",
    description: "Deep dive technical customer webinar on how Walmart achieved real-time inventory and replenishment.",
    image: walmartImg,
    tags: ["Case Study", "Retail", "Scale"],
    link: "https://www.confluent.io/resources/online-talk/how-walmart-made-real-time-inventory-and-replenishment-a-reality"
  }
];

const categories = ["All", "Webinars", "Blogs", "Technical Assets", "Ebooks"];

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
              A curated collection of strategic campaigns, technical assets, and thought leadership that drove over <span className="font-semibold text-primary">$120M in pipeline</span>.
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
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                  <Card className="group h-full overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 bg-card">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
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
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
