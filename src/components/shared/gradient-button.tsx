"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

type GradientButtonProps = {
  glow?: boolean;
  children?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  size?: "default" | "sm" | "lg" | "icon";
  type?: "button" | "submit" | "reset";
};

export const GradientButton = forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ className, children, glow = true, ...props }, ref) => {
    return (
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={cn("relative inline-block", glow && "")}
      >
        {glow && (
          <div
            className="absolute -inset-1 rounded-lg opacity-60 blur-lg transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "linear-gradient(135deg, rgba(0,229,255,0.4) 0%, rgba(0,102,255,0.4) 100%)",
            }}
          />
        )}
        <Button
          className={cn(
            "gradient-cyan relative text-white font-semibold border-0 shadow-lg hover:shadow-cyan-500/25 transition-all duration-300",
            className
          )}
          {...props}
        >
          {children}
        </Button>
      </motion.div>
    );
  }
);

GradientButton.displayName = "GradientButton";
