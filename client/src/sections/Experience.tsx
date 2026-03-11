import { motion } from "framer-motion";
import { experiences } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";
import { Briefcase } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-secondary/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Career Timeline" 
          subtitle="A track record of delivering robust software solutions and leading mobile engineering teams."
        />

        <div className="relative mt-16">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-border rounded-full" />

          {experiences.map((exp, idx) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className={`relative flex items-center mb-12 last:mb-0 ${
                idx % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
              } flex-row`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground border-4 border-background z-10 shadow-md">
                <Briefcase className="w-5 h-5" />
              </div>

              {/* Content Card */}
              <div className="ml-16 md:ml-0 w-full md:w-1/2 md:px-8">
                <div className={`bg-card p-6 md:p-8 rounded-3xl border border-border shadow-sm hover:shadow-lg transition-shadow ${
                  idx % 2 === 0 ? "md:text-left" : "md:text-right"
                }`}>
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                    {exp.period}
                  </span>
                  <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                  <h4 className="text-lg text-muted-foreground font-medium mb-4">
                    {exp.company} {exp.location && `• ${exp.location}`}
                  </h4>
                  <p className="text-foreground leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
