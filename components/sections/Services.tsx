"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { ArrowRight, BarChart, Briefcase, Cpu, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const SERVICES = [
  {
    title: "Consulting",
    description: "Deep strategic advisory to navigate complex market dynamics and drive growth.",
    icon: Briefcase,
    image: "/images/service-1.png",
  },
  {
    title: "Audit & Assurance",
    description: "High-integrity audit services providing clarity and confidence to stakeholders.",
    icon: ShieldCheck,
    image: "/images/service-2.png",
  },
  {
    title: "Risk & Financial",
    description: "Mitigate risks and optimize financial structures for long-term sustainability.",
    icon: BarChart,
    image: "/images/service-3.png",
  },
  {
    title: "AI & Analytics",
    description: "Leveraging cutting-edge data science to uncover actionable business insights.",
    icon: Cpu,
    image: "/images/service-4.png",
  },
];

export default function Services() {
  return (
    <section className="py-24 relative overflow-hidden" id="services">
      {/* Architectural Grid */}
      <div className="absolute inset-0 grid-pattern pointer-events-none -z-10" />
      <div className="container mx-auto px-12 max-w-[1400px] relative z-10">
        <SectionHeading
          badge="What We Do"
          subtitle="We champion the bold to achieve the extraordinary through comprehensive strategic services."
        >
          We Champion the Bold to Achieve <br className="hidden md:block" /> the Extraordinary
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group flex flex-col h-full bg-card rounded-3xl border border-accent/50 dark:border-border-soft overflow-hidden transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative h-60 overflow-hidden">
                  <ImagePlaceholder
                    src={service.image}
                    alt={service.title}
                    containerClassName="h-full"
                    className="transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-6 left-6 w-14 h-14 bg-card/90 backdrop-blur-md rounded-2xl flex items-center justify-center text-primary shadow-lg transition-transform group-hover:rotate-12">
                    <service.icon size={28} />
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow group-hover:bg-accent/[0.02] transition-colors duration-500">
                  <h3 className="text-2xl font-bold text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-primary/60 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                  <div className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center transition-all duration-300 group-hover:bg-primary dark:group-hover:bg-accent group-hover:text-white dark:group-hover:text-accent-foreground">
                    <ArrowRight size={20} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-accent dark:text-primary/30 group-hover:text-accent transition-colors">
                    Service 0{index + 1}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
