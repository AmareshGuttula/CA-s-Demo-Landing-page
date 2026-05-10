"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ImagePlaceholderProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  text?: string;
}

export default function ImagePlaceholder({
  src,
  alt,
  className,
  containerClassName,
  text,
}: ImagePlaceholderProps) {
  const [error, setError] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-white/50 dark:bg-black/5 flex items-center justify-center min-h-[200px]",
        error ? "border-2 border-dashed border-primary/20" : "",
        containerClassName
      )}
    >
      {!error ? (
        <img
          src={src}
          alt={alt}
          className={cn("absolute inset-0 w-full h-full object-cover", className)}
          onError={() => setError(true)}
        />
      ) : (
        <div className="flex flex-col items-center justify-center text-primary/40 p-4 text-center">
          <span className="text-sm font-medium uppercase tracking-widest">{text || alt}</span>
          <span className="text-xs mt-1 opacity-50 italic">({src})</span>
        </div>
      )}
    </div>
  );
}
