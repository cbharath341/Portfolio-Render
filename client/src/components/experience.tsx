import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Calendar, GraduationCap, Building2 } from "lucide-react";

const experiences = [
  {
    role: "Head of Product and Solutions Marketing",
    company: "Firebolt",
    period: "Oct 2025 - Present",
    description: "Building a unified messaging architecture across developer and enterprise audiences. Delivering sales enablement for core plays and 12+ strategic deals. Establishing win/loss and competitive intel motions to inform roadmap.",
    skills: ["Unified Messaging", "Sales Enablement", "Win/Loss Analysis"]
  },
  {
    role: "Director of Product Marketing",
    company: "Confluent",
    period: "Jan 2021 - Oct 2025",
    description: "Generated $120M in pipeline through PLG and enterprise GTM motions. Launched RAG and agentic AI use cases resulting in 130+ opportunities in one quarter. Drove 32k+ web visitors and #1 SEO ranking for priority keywords.",
    skills: ["GTM Strategy", "Pipeline Generation", "AI & RAG", "SEO"]
  },
  {
    role: "Chief Marketing Officer (Part Time)",
    company: "DataQG",
    period: "Oct 2021 - Oct 2025",
    description: "Built GTM foundation for data integration platform. Grew virtual community 10x in 6 months through practitioner content and community roundtables.",
    skills: ["Community Growth", "GTM Foundation", "Partner Marketing"]
  },
  {
    role: "Senior WW Portfolio Marketing Manager",
    company: "IBM",
    period: "July 2018 - Jan 2021",
    description: "Grew revenue 20% QoQ for Data and AI portfolio. Generated $32M in validated lead revenue through thought leadership. Increased analyst and customer engagement 300% YoY.",
    skills: ["Portfolio Marketing", "Lead Revenue", "Analyst Relations"]
  },
  {
    role: "Product Marketing Manager",
    company: "MKS Instruments",
    period: "2013 - April 2018",
    description: "Launched company's first modular analytics platform. Drove $300K bookings in year one and supported BU growth from $42M to $51M.",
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
