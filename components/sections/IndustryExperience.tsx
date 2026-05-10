"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedButton from "@/components/ui/AnimatedButton";
import { ChevronDown, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const INDUSTRIES = [
  {
    name: "Automotive",
    description: "Driving digital transformation and sustainable supply chains in the evolving mobility landscape.",
  },
  {
    name: "Banking",
    description: "Modernizing financial institutions with AI-driven compliance and digital-first banking solutions.",
  },
  {
    name: "Energy",
    description: "Navigating the energy transition with strategic investments in renewable infrastructure.",
  },
  {
    name: "Healthcare",
    description: "Optimizing patient outcomes through data-driven clinical operations and digital health innovation.",
  },
  {
    name: "Telecom",
    description: "Accelerating 5G deployment and creating new value streams in a hyper-connected world.",
  },
  {
    name: "Investment Management",
    description: "Maximizing portfolio performance through advanced risk modeling and global market insights.",
  },
];

export default function IndustryExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="py-24 bg-transparent relative overflow-hidden" id="industries">
      {/* Architectural Grid */}
      <div className="absolute inset-0 grid-pattern pointer-events-none -z-10" />
      <div className="container mx-auto px-12 max-w-[1400px] relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Decorative Component (Radar Chart Style) */}
          <div className="relative aspect-square max-w-[500px] mx-auto lg:mx-0">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-[1px] border-primary/5 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[15%] border-[1px] border-primary/10 rounded-full"
            />
            <div className="absolute inset-[30%] border-[1px] border-primary/20 rounded-full border-dashed" />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 bg-accent rounded-full blur-[40px] opacity-20" />
              <div className="z-10 text-center">
                <div className="text-5xl font-bold text-primary">6</div>
                <div className="text-xs font-bold uppercase tracking-widest text-primary/40">Core Verticals</div>
              </div>
            </div>

            {/* Radar Lines */}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <div
                key={deg}
                className="absolute top-1/2 left-1/2 w-1/2 h-[1px] bg-primary/5 origin-left"
                style={{ transform: `rotate(${deg}deg)` }}
              />
            ))}

            {/* Pulsing Dots */}
            {isMounted && INDUSTRIES.map((_, i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                className="absolute w-3 h-3 bg-accent rounded-full shadow-[0_0_15px_rgba(199,255,63,0.8)]"
                style={{
                  top: `${50 + 40 * Math.sin((i * 60 * Math.PI) / 180)}%`,
                  left: `${50 + 40 * Math.cos((i * 60 * Math.PI) / 180)}%`,
                  transform: "translate(-50%, -50%)",
                }}
              />
            ))}
          </div>

          {/* Right Accordion */}
          <div>
            <SectionHeading badge="Industry Presence" align="left" className="mb-10">
              Tailored Solutions for <br /> Global Sectors
            </SectionHeading>

            <div className="space-y-4">
              {INDUSTRIES.map((industry, index) => (
                <div
                  key={industry.name}
                  className={cn(
                    "rounded-2xl border transition-all duration-300",
                    activeIndex === index
                      ? "bg-card border-primary/10 shadow-lg"
                      : "bg-transparent border-transparent hover:border-primary/5"
                  )}
                >
                  <button
                    onClick={() => setActiveIndex(index)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left"
                  >
                    <span className={cn(
                      "text-xl font-bold transition-colors",
                      activeIndex === index ? "text-primary" : "text-primary/40"
                    )}>
                      {industry.name}
                    </span>
                    <ChevronDown
                      className={cn(
                        "transition-transform duration-300",
                        activeIndex === index ? "rotate-180 text-accent" : "text-primary/20"
                      )}
                    />
                  </button>
                  <AnimatePresence>
                    {activeIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 pb-8 text-primary/60 leading-relaxed">
                          {industry.description}
                          <div className="mt-6 flex items-center gap-4">
                            <span className="text-xs font-black uppercase tracking-widest text-accent">Case Study Available</span>
                            <div className="flex-grow h-[1px] bg-primary/5" />
                            <ExternalLink size={16} className="text-primary/20" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-24">
          <motion.div
            whileHover={{ y: -10 }}
            className="p-12 rounded-[2.5rem] bg-card border border-border-soft hover:border-accent/5 transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary dark:group-hover:bg-accent group-hover:text-white dark:group-hover:text-accent-foreground transition-colors">
                <ExternalLink size={24} />
              </div>
              <h4 className="text-3xl font-bold text-primary mb-6">Expert Insights</h4>
              <p className="text-primary/60 text-lg leading-relaxed">
                "Our partnership with Welwaat transformed our risk management framework, enabling us to scale securely in emerging markets."
              </p>
            </div>
            <div className="mt-12 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10" />
              <div>
                <div className="font-bold text-primary group-hover:text-accent transition-colors duration-300">Marcus Thorne</div>
                <div className="text-sm text-primary/40">CEO, Global FinTech Solutions</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="p-12 rounded-[2.5rem] bg-accent dark:bg-card dark:border dark:border-accent/20 flex flex-col justify-between group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 blur-[80px] -z-1" />
            <div>
              <div className="inline-flex px-3 py-1 bg-primary text-background text-[10px] font-black uppercase tracking-widest rounded-full mb-8 group-hover:bg-accent dark:group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                Featured Case Study
              </div>
              <h4 className="text-3xl font-bold text-primary mb-6">Energy Transition 2026</h4>
              <p className="text-primary/70 text-lg leading-relaxed">
                How we helped a Fortune 500 energy company transition 40% of their operations to renewables in just 18 months.
              </p>
            </div>
            <div className="mt-12">
              <AnimatedButton variant="primary" className="dark:hover:bg-accent dark:hover:text-accent-foreground transition-all duration-300">
                View Project Details
              </AnimatedButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
