"use client";

import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface StatsCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  className?: string;
  light?: boolean;
}

export default function StatsCounter({
  value,
  suffix = "",
  prefix = "",
  label,
  className,
  light = false,
}: StatsCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const springValue = useSpring(0, {
    stiffness: 100,
    damping: 30,
  });

  const count = useTransform(springValue, (v) => {
    if (v >= 1000) {
      return (v / 1000).toFixed(1) + "k";
    }
    return Math.floor(v).toLocaleString();
  });

  useEffect(() => {
    if (isInView) {
      springValue.set(value);
    }
  }, [isInView, springValue, value]);

  return (
    <div ref={ref} className={cn("flex flex-col gap-2", className)}>
      <motion.div
        className={cn(
          "text-4xl md:text-5xl font-bold tracking-tight flex items-baseline",
          light ? "text-accent" : "text-primary"
        )}
      >
        <span>{prefix}</span>
        <motion.span>{count}</motion.span>
        <span>{suffix}</span>
      </motion.div>
      <span className={cn("text-sm font-medium uppercase tracking-widest", light ? "text-white/60" : "text-primary/60")}>
        {label}
      </span>
    </div>
  );
}
