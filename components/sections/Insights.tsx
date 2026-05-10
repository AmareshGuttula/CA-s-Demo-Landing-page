"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const INSIGHTS = [
  {
    title: "The Future of AI in Financial Risk Management",
    category: "Financial Services",
    date: "May 12, 2026",
    image: "/images/insight-1.png",
    featured: true,
  },
  {
    title: "Sustainable Supply Chains: A Strategic Imperative",
    category: "Operations",
    date: "May 08, 2026",
    image: "/images/insight-2.png",
    featured: false,
  },
  {
    title: "Global Market Volatility and Its Impact on Tech",
    category: "Strategy",
    date: "May 05, 2026",
    image: "/images/insight-3.png",
    featured: false,
  },
];

export default function Insights() {
  return (
    <section className="py-24 relative overflow-hidden" id="insights">
      {/* Architectural Grid */}
      <div className="absolute inset-0 grid-pattern pointer-events-none -z-10" />
      <div className="container mx-auto px-12 max-w-[1400px] relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <SectionHeading
            badge="Knowledge Hub"
            align="left"
            className="mb-0"
          >
            Insights to Shape Your <br /> Perspective
          </SectionHeading>
          <motion.button
            whileHover={{ x: 10 }}
            className="flex items-center gap-3 text-primary font-bold group mt-8 md:mt-0 hover:text-accent transition-colors"
          >
            View All Insights <ArrowRight size={20} className="text-accent" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {INSIGHTS.map((insight, index) => (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "group cursor-pointer",
                insight.featured ? "lg:col-span-1" : ""
              )}
            >
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden mb-8">
                <ImagePlaceholder
                  src={insight.image}
                  alt={insight.title}
                  containerClassName="h-full"
                  className="transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6 px-4 py-1.5 bg-card/90 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest text-primary shadow-lg">
                  {insight.category}
                </div>
              </div>
              
              <div className="text-sm text-primary/40 font-medium mb-4 flex items-center gap-3">
                <span>{insight.date}</span>
                <span className="w-1 h-1 bg-accent rounded-full" />
                <span>8 min read</span>
              </div>
              
              <h3 className="text-2xl font-bold text-primary mb-6 leading-tight group-hover:text-accent transition-colors duration-300">
                {insight.title}
              </h3>
              
              <div className="w-full h-[1px] bg-primary/10 relative overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  className="absolute inset-0 bg-accent"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
