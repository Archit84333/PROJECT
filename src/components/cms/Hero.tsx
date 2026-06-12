"use client";

import { motion } from "framer-motion";

export function Hero({ title, subtitle, image, buttonText, buttonLink }: any) {
  return (
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-neutral-100">
      <div className="container mx-auto px-4 z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold text-neutral-900 mb-4"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-neutral-600 mb-8 max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
        <motion.a
          href={buttonLink}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:opacity-90 transition"
        >
          {buttonText}
        </motion.a>
      </div>
      {image && (
        <div className="absolute inset-0 z-0">
            {/* Image placeholder */}
            <div className="w-full h-full bg-gradient-to-r from-neutral-200 to-neutral-100" />
        </div>
      )}
    </section>
  );
}
