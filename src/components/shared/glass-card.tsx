"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassCardProps {
  children?: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  className,
  children,
  hover = true,
  glow = false,
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onClick={onClick}
      className={cn(
        "glass rounded-xl p-6 transition-all duration-300",
        hover && "hover:glass-hover cursor-pointer",
        glow && "hover:shadow-lg hover:shadow-cyan-500/10",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
