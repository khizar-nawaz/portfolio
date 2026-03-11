import { motion } from "framer-motion";
import { arsenal } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";

export function TechnicalArsenal() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Technical Arsenal" 
          subtitle="Comprehensive skill set encompassing mobile engineering, backend infrastructure, and AI integrations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {arsenal.map((area, idx) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card rounded-3xl p-8 border border-border shadow-lg shadow-black/5 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center mr-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{area.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {area.skills.map(skill => (
                    <span 
                      key={skill}
                      className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
