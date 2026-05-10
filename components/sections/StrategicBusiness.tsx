"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import StatsCounter from "@/components/ui/StatsCounter";
import { CheckCircle2, Zap, Target, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    title: "Deep Expertise",
    description: "Industry-leading professionals with decades of combined experience across global markets.",
    icon: Zap,
  },
  {
    title: "Collaborative Approach",
    description: "We work as an extension of your team, ensuring seamless integration and alignment.",
    icon: Target,
  },
  {
    title: "Philosophy of Evidence",
    description: "Every strategy is backed by rigorous data analysis and empirical research.",
    icon: CheckCircle2,
  },
  {
    title: "The Know-how",
    description: "Practical insights and technical proficiency to execute complex transformations.",
    icon: BookOpen,
  },
];

const STATS = [
  { value: 600, suffix: "+", label: "Global Clients" },
  { value: 5, prefix: "$", suffix: "bn", label: "Capital Saved" },
  { value: 80, suffix: "%", label: "Success Rate" },
  { value: 90, suffix: "+", label: "Client Retention" },
];

export default function StrategicBusiness() {
  return (
    <section className="py-24 bg-section-dark relative overflow-hidden">
      {/* Decorative Grids & Glows */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#c7ff3f 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 blur-[150px] rounded-full" />

      <div className="container mx-auto px-12 max-w-[1400px] relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-end mb-24">
          <SectionHeading
            badge="Strategic Impact"
            align="left"
            light
            className="mb-0"
          >
            Strategic Interventions that Transform <br /> our Clients’ Business Trajectory
          </SectionHeading>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xl text-white/60 max-w-xl leading-relaxed mb-4"
          >
            We don't just advise; we partner. Our methodology is built on a foundation of deep domain expertise and a relentless commitment to measurable results.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:bg-white/10 hover:border-accent/30 transition-all duration-500"
            >
              <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center text-accent mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                <feature.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-white/60 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 pt-24 border-t border-white/10">
          {STATS.map((stat, index) => (
            <StatsCounter
              key={stat.label}
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
              label={stat.label}
              light
            />
          ))}
        </div>
      </div>
    </section>
  );
}
