"use client";

import { motion } from "framer-motion";
import AnimatedButton from "@/components/ui/AnimatedButton";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { ArrowRight, ChevronRight, TrendingUp, Users, Shield, Award } from "lucide-react";
import { cn } from "@/lib/utils";

const STATS = [
  { icon: Shield, label: "Trusted Partner", value: "25+" },
  { icon: TrendingUp, label: "Financial Services", value: "100+" },
  { icon: Users, label: "Analytics Experts", value: "500+" },
  { icon: Award, label: "Global Growth", value: "40%" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Architectural Grid */}
      <div className="absolute inset-0 grid-pattern pointer-events-none -z-10" />
      
      {/* Decorative Blobs */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-accent/10 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-accent/5 blur-[100px] rounded-full -z-10" />

      <div className="container mx-auto px-6 max-w-[1300px]">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-background/95 backdrop-blur-xl shadow-md border border-border-soft mb-8"
            >
              <span className="w-2 h-2 bg-accent rounded-full animate-ping" />
              <span className="text-xs font-bold uppercase tracking-widest text-primary/70">
                Premium Consulting 2026
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-primary leading-[1] mb-8"
            >
              Your Trusted <br />
                <span className="text-accent relative">
                Consulting
                <svg className="absolute -bottom-2 left-0 w-full h-4 text-accent/30 -z-10" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0 15 Q 50 0 100 15" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span> Partner
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-primary/60 max-w-xl mb-10 leading-relaxed"
            >
              We provide strategic interventions that transform our clients' business trajectory through evidence-based philosophy and deep expertise.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <AnimatedButton variant="primary" size="lg" className="px-12 font-black tracking-tight group hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent dark:hover:text-accent-foreground transition-all duration-500">
                <span className="flex items-center gap-3">
                  Get Started <ArrowRight size={20} className="transition-transform duration-500 group-hover:translate-x-1.5" />
                </span>
              </AnimatedButton>
              <AnimatedButton variant="outline" size="lg" className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent dark:hover:text-accent-foreground transition-all duration-500">
                Watch Insights
              </AnimatedButton>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative flex justify-end"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden aspect-[3/4] shadow-2xl w-full max-w-[480px]">
              <ImagePlaceholder
                src="/images/hero.png"
                alt="Hero Image"
                containerClassName="h-full"
                text="Strategic Excellence"
              />
              
              {/* Floating Card - Now anchored to the image */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-6 left-6 z-20 bg-card/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-border-soft max-w-[200px]"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                    <TrendingUp className="text-primary" size={20} />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-primary">94%</div>
                    <div className="text-[10px] text-primary/40 font-bold uppercase tracking-wider">Growth</div>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-primary/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "94%" }}
                    transition={{ duration: 1.5, delay: 1 }}
                    className="h-full bg-accent"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-32">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="group p-8 rounded-2xl bg-card border border-border-soft hover:border-accent transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >
              <stat.icon className="w-8 h-8 text-primary/20 mb-6 group-hover:text-accent transition-colors" />
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm font-medium uppercase tracking-widest text-primary/40">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
