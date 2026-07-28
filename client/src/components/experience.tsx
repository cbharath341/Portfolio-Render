import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Calendar, GraduationCap, Building2 } from "lucide-react";

const experiences = [
  {
    role: "Head of Product and Solutions Marketing",
    company: "Collate",
    period: "March 2026 - Present",
    description: "Built the company and product narrative around the open context layer for AI, validated by 10+ enterprise customers and 10+ analysts across Forrester, IDC, and Gartner. Led the launch of Collate 2.0, an AI-first release spanning governed metadata, semantic context, AI agents, and MCP. Shape competitive positioning against Unity Catalog and integrated catalog platforms.",
    skills: ["Category Narrative", "AI Agents & MCP", "Data Governance", "Competitive Positioning"]
  },
  {
    role: "Director of Product/Solutions Marketing",
    company: "Confluent",
    period: "Jan 2021 - Oct 2025",
    description: "Architected the PLG-to-enterprise conversion funnel that generated $120M in marketing-sourced pipeline. Launched workload-led GTM plays for RAG and agentic AI, driving 130+ opportunities in the first quarter. Built the \"Data Streaming Platform\" category with Forrester and led competitive plays against AWS MSK and cloud data warehouses.",
    skills: ["GTM Strategy", "Pipeline Generation", "AI & RAG", "Competitive Intel"]
  },
  {
    role: "Senior WW Portfolio Marketing Manager, Data and AI",
    company: "IBM",
    period: "Jul 2018 - Jan 2021",
    description: "Defined portfolio-level GTM strategy and competitive positioning across the data and AI platform, helping turn around an underperforming unit and grow revenue 20% QoQ. Generated $32M in validated lead revenue and increased customer advocacy participation 300% YoY.",
    skills: ["Portfolio Marketing", "Lead Revenue", "Analyst Relations"]
  },
  {
    role: "Chief Marketing Officer (Part Time)",
    company: "DataQG (Advisory)",
    period: "Oct 2021 - Oct 2025",
    description: "Laid the GTM foundation for a data integration and governance platform: messaging, content strategy, SEO, and partner marketing. Grew virtual practitioner community 10x in 6 months.",
    skills: ["Community Growth", "GTM Foundation", "Partner Marketing"]
  },
  {
    role: "Product Marketing Manager, Analytics Platform",
    company: "MKS Instruments",
    period: "2013 - Apr 2018",
    description: "Contributed to BU revenue growth from $42M to $51M by creating the product roadmap and go-to-market plan, informed by customer interviews, field trials, and competitive analysis.",
    skills: ["Product Launch", "Analytics Platform", "Customer Discovery"]
  }
];

const education = [
  {
    degree: "Master of Business Administration",
    school: "The University of Texas at Austin, McCombs School of Business",
    location: "Austin, TX"
  },
  {
    degree: "Master of Science in Electrical Engineering",
    school: "Louisiana State University",
    location: "Baton Rouge, LA"
  }
];

export default function Experience() {
  return (
    <section className="py-24 px-4 md:px-8 bg-background">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Experience & Education</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </div>

        <div className="relative space-y-12 mb-20">
          {/* Vertical Line */}
          <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row gap-8 items-start ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-4 w-4 h-4 bg-background border-4 border-primary rounded-full translate-x-[-7px] md:left-1/2 md:-translate-x-1/2 z-10" />

              {/* Date (Desktop) */}
              <div className={`hidden md:block w-1/2 pt-1 ${index % 2 === 0 ? "text-right pr-12" : "pl-12"}`}>
                <span className="font-mono text-sm text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
                  {exp.period}
                </span>
              </div>

              {/* Content Card */}
              <div className="w-full md:w-1/2 pl-12 md:pl-0">
                <Card className={`border-none shadow-md hover:shadow-lg transition-shadow duration-300 ${
                   index % 2 === 0 ? "md:mr-12" : "md:ml-12"
                }`}>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex flex-col gap-1">
                      <div className="md:hidden mb-2">
                        <span className="font-mono text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded-full">
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="font-bold text-xl text-primary flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-accent-foreground" />
                        {exp.role}
                      </h3>
                      <p className="text-primary/80 font-medium">{exp.company}</p>
                    </div>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {exp.skills.map(skill => (
                        <Badge key={skill} variant="outline" className="text-xs font-normal border-border">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-border">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (index * 0.1) }}
              >
                <Card className="h-full border-none shadow-sm bg-secondary/20">
                  <CardContent className="p-6 flex gap-4 items-start">
                    <div className="p-3 bg-white rounded-full shadow-sm">
                      <GraduationCap className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-primary">{edu.degree}</h4>
                      <p className="text-muted-foreground text-sm">{edu.school}</p>
                      <p className="text-muted-foreground/60 text-xs mt-1">{edu.location}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
