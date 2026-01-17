import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Calendar, GraduationCap } from "lucide-react";

const experiences = [
  {
    role: "Senior Product Marketing Manager",
    company: "TechFlow Inc.",
    period: "2022 - Present",
    description: "Leading GTM strategy for the enterprise suite. Managed a team of 3 marketers. Increased ARR by 25% YoY through targeted campaigns.",
    skills: ["Team Leadership", "GTM Strategy", "Enterprise B2B"]
  },
  {
    role: "Product Marketing Manager",
    company: "DataSphere Solutions",
    period: "2020 - 2022",
    description: "Owned product messaging and positioning for the core data platform. Launched 4 major features and conducted 50+ customer interviews.",
    skills: ["Customer Research", "Messaging", "Sales Enablement"]
  },
  {
    role: "Content Marketing Specialist",
    company: "Creative Digital Agency",
    period: "2018 - 2020",
    description: "Produced high-converting content assets including whitepapers, case studies, and blog posts. Managed editorial calendar.",
    skills: ["Content Strategy", "SEO", "Copywriting"]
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

        <div className="relative space-y-12">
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
      </div>
    </section>
  );
}
