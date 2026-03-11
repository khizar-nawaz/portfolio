import { motion } from "framer-motion";
import { processes } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";
import { CheckCircle2 } from "lucide-react";

export function Process() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="How I Build Products" 
          subtitle="A systematic approach to transforming ideas into polished, production-ready software."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {processes.map((process, idx) => (
            <motion.div
              key={process.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <div className="absolute -top-6 left-8 w-12 h-12 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg">
                {idx + 1}
              </div>
              <h4 className="text-xl font-bold mt-4 mb-3">{process.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {process.description}
              </p>
              <CheckCircle2 className="absolute bottom-8 right-8 w-6 h-6 text-primary/20" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
