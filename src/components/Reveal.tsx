"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView, useAnimation, Variant } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

export const Reveal = ({
  children,
  width = "fit-content",
  className = "",
  delay = 0.25,
  direction = "up",
}: RevealProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    }
  }, [isInView, mainControls]);

  const getVariants = (dir: string): { hidden: Variant; visible: Variant } => {
    switch (dir) {
      case "up":
        return {
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        };
      case "down":
        return {
          hidden: { opacity: 0, y: -75 },
          visible: { opacity: 1, y: 0 },
        };
      case "left":
        return {
          hidden: { opacity: 0, x: -75 },
          visible: { opacity: 1, x: 0 },
        };
      case "right":
        return {
          hidden: { opacity: 0, x: 75 },
          visible: { opacity: 1, x: 0 },
        };
      default: // none or fade
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1 },
        };
    }
  };

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${width === "100%" ? "w-full" : "w-fit mx-auto"} ${className}`}
    >
      <motion.div
        variants={getVariants(direction)}
        initial="hidden"
        animate={mainControls}
        transition={{ duration: 0.5, delay: delay }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};
