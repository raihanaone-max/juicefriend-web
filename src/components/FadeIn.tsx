import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right";

export default function FadeIn({ 
  children, 
  delay = 0, 
  direction = "up",
  className = "" 
}: { 
  children: ReactNode, 
  delay?: number, 
  direction?: Direction,
  className?: string 
}) {
  const directionOffset = 60; // Increased distance for a more pronounced effect
  
  const getInitialOffset = () => {
    switch (direction) {
      case "up": return { y: directionOffset, x: 0 };
      case "down": return { y: -directionOffset, x: 0 };
      case "left": return { x: directionOffset, y: 0 };
      case "right": return { x: -directionOffset, y: 0 };
      default: return { y: directionOffset, x: 0 };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...getInitialOffset() }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-10px" }}
      transition={{ 
        duration: 1, 
        delay,
        type: "spring",
        bounce: 0.3 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
