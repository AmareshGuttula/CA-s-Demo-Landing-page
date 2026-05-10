"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  subtitle?: string;
  badge?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}

export default function SectionHeading({
  children,
  subtitle,
  badge,
  align = "center",
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-20 flex flex-col",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {badge && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={cn(
            "px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6",
            light ? "bg-white/10 text-accent" : "bg-primary/5 dark:bg-accent/10 text-primary dark:text-accent"
          )}
        >
          {badge}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className={cn(
          "text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1]",
          light ? "text-white" : "text-primary"
        )}
      >
        {children}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={cn(
            "text-lg md:text-xl max-w-2xl leading-relaxed",
            light ? "text-white/70" : "text-primary/60"
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
