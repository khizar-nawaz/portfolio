import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, Linkedin, MapPin, Send, Loader2 } from "lucide-react";
import { personalInfo } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";
import { useContact } from "@/hooks/use-contact";

// Match the insertMessageSchema from shared/schema roughly for client-side
const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function Contact() {
  const { mutate: sendMessage, isPending } = useContact();
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema)
  });

  const onSubmit = (data: ContactFormValues) => {
    sendMessage(data, {
      onSuccess: () => reset()
    });
  };

  const contactCards = [
    { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: "Phone", value: "Available upon request", href: "#" },
    { icon: Linkedin, label: "LinkedIn", value: "Khizar Nawaz", href: "https://linkedin.com/in/khizarnawaz" },
    { icon: MapPin, label: "Location", value: personalInfo.location, href: "#" },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Let's Build Something Great" 
          subtitle="Have a project in mind? Send me a message and I will respond within 24 hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mt-16">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {contactCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.a
                  key={idx}
                  href={card.href}
                  target={card.label === 'LinkedIn' ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center p-6 bg-card rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">{card.label}</h4>
                    <p className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{card.value}</p>
                  </div>
                </motion.a>
              );
            })}
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="bg-card p-8 rounded-3xl border border-border shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input 
                    {...register("name")}
                    className={`w-full px-4 py-3 rounded-xl bg-background border ${errors.name ? 'border-destructive' : 'border-border'} focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all`}
                    placeholder="John Doe"
                  />
                  {errors.name && <span className="text-destructive text-xs mt-1 block">{errors.name.message}</span>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input 
                    {...register("email")}
                    className={`w-full px-4 py-3 rounded-xl bg-background border ${errors.email ? 'border-destructive' : 'border-border'} focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <span className="text-destructive text-xs mt-1 block">{errors.email.message}</span>}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Subject</label>
                <input 
                  {...register("subject")}
                  className={`w-full px-4 py-3 rounded-xl bg-background border ${errors.subject ? 'border-destructive' : 'border-border'} focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all`}
                  placeholder="App Development Inquiry"
                />
                {errors.subject && <span className="text-destructive text-xs mt-1 block">{errors.subject.message}</span>}
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  {...register("message")}
                  rows={5}
                  className={`w-full px-4 py-3 rounded-xl bg-background border ${errors.message ? 'border-destructive' : 'border-border'} focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none`}
                  placeholder="Tell me about your project..."
                />
                {errors.message && <span className="text-destructive text-xs mt-1 block">{errors.message.message}</span>}
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full flex items-center justify-center px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-primary to-purple-600 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none transition-all duration-200"
              >
                {isPending ? (
                  <>Sending... <Loader2 className="ml-2 w-5 h-5 animate-spin" /></>
                ) : (
                  <>Send Message <Send className="ml-2 w-5 h-5" /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
