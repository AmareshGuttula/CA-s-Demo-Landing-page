"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { ArrowUpRight, BarChart3, Globe, Zap } from "lucide-react";

const CARDS = [
  {
    title: "About Our Vision",
    description: "We are a team of strategic thinkers dedicated to solving complex business challenges with innovative solutions.",
    className: "md:col-span-2 md:row-span-1 bg-primary dark:bg-section-dark text-white p-10",
    type: "text",
    icon: Globe,
  },
  {
    title: "Recognition",
    description: "Awarded 'Best Strategic Consultancy' 3 years in a row.",
    className: "md:col-span-1 md:row-span-1 bg-accent dark:bg-card dark:border dark:border-accent/20 p-10",
    type: "text",
    icon: Zap,
  },
  {
    src: "/images/bento-1.png",
    alt: "Future Insights",
    className: "md:col-span-1 md:row-span-2",
    type: "image",
  },
  {
    title: "Annual Report 2025",
    description: "Dive deep into our performance and impact over the last fiscal year.",
    className: "md:col-span-1 md:row-span-1 bg-card border border-border-soft p-10",
    type: "mixed",
    icon: BarChart3,
  },
  {
    src: "/images/bento-2.png",
    alt: "Team Collaboration",
    className: "md:col-span-2 md:row-span-1",
    type: "image",
  },
];

export default function FeaturedGrid() {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden" id="about">
      {/* Architectural Grid */}
      <div className="absolute inset-0 grid-pattern pointer-events-none -z-10" />
      <div className="container mx-auto px-12 max-w-[1400px] relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {CARDS.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={cn(
                "rounded-3xl overflow-hidden relative group cursor-pointer",
                card.className
              )}
            >
              {card.type === "image" ? (
                <div className="h-full w-full">
                  <ImagePlaceholder
                    src={card.src!}
                    alt={card.alt!}
                    containerClassName="h-full"
                    className="transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-primary transform scale-0 group-hover:scale-100 transition-transform duration-500">
                      <ArrowUpRight size={32} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col justify-between">
                  <div>
                    {card.icon && (
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center mb-8 transition-transform group-hover:rotate-12",
                        (card.className.includes("bg-primary") || card.className.includes("bg-section-dark")) 
                          ? "bg-white/10 text-accent" 
                          : "bg-primary/5 text-primary dark:text-accent"
                      )}>
                        <card.icon size={24} />
                      </div>
                    )}
                    <h3 className={cn(
                      "text-3xl font-bold mb-4 tracking-tight",
                      (card.className.includes("bg-primary") || card.className.includes("bg-section-dark")) 
                        ? "text-white" 
                        : "text-primary dark:text-foreground"
                    )}>
                      {card.title}
                    </h3>
                    <p className={cn(
                      "text-lg opacity-80 leading-relaxed",
                      (card.className.includes("bg-primary") || card.className.includes("bg-section-dark")) 
                        ? "text-white/70" 
                        : "text-primary/60 dark:text-foreground/70"
                    )}>
                      {card.description}
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <div className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:gap-2 group-hover:w-auto group-hover:px-4",
                      (card.className.includes("bg-primary") || card.className.includes("bg-section-dark")) 
                        ? "bg-accent text-accent-foreground" 
                        : "bg-primary dark:bg-accent text-white dark:text-accent-foreground"
                    )}>
                      <span className="hidden group-hover:block whitespace-nowrap text-sm font-bold">Read More</span>
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
