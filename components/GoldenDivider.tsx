import { motion } from "framer-motion";
import React from "react";

export function GoldenDivider() {
  return (
    <div className="w-full py-6">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="h-[2px] origin-left rounded-full bg-gradient-to-r from-bronze via-golden to-bronze"
      />
    </div>
  );
}


