"use client"

import { motion } from "framer-motion"

const brands = [
  "Ulya Hijab", "Jawhara Syar'i", "Hidah Pratama", "Si.Se.Sa", "Vanilla Hijab", "Buttonscarves"
]

export function BrandMarquee() {
  return (
    <section className="py-20 bg-background border-y border-muted/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <span className="uppercase tracking-[0.3em] text-xs text-foreground/40 font-medium italic">Honored to have worked with</span>
      </div>
      
      <div className="flex relative overflow-hidden">
        <motion.div 
          className="flex whitespace-nowrap space-x-16 md:space-x-32"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {/* Repeat brands multiple times for seamless loop */}
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <span 
              key={i} 
              className="font-serif text-3xl md:text-5xl text-foreground/20 uppercase tracking-[0.2em] transition-colors hover:text-primary/40 cursor-default"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
