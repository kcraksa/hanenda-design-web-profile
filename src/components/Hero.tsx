"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-background">
      <div className="max-w-5xl mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
        >
          <span className="uppercase tracking-[0.4em] text-[10px] md:text-xs mb-8 block font-bold text-primary italic">
            Fashion Designer Boutique
          </span>
          <h1 className="font-serif text-6xl md:text-8xl mb-8 leading-[1.1] tracking-tight">
            The Art of <br />
            <span className="italic">Elegant Modesty</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-foreground/50 mb-12 font-light leading-relaxed">
            Curating timeless collections that blend syar'i principles with 
            modern high-fashion aesthetics.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a 
              href="/portfolio" 
              className="px-12 py-4 bg-primary text-white uppercase tracking-[0.2em] text-[10px] font-bold rounded-full hover:bg-burgundy hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1"
            >
              View Collection
            </a>
            <a 
              href="/contact" 
              className="px-12 py-4 border border-primary/20 text-foreground uppercase tracking-[0.2em] text-[10px] font-bold rounded-full hover:bg-primary/5 transition-all duration-500"
            >
              Talk to Designer
            </a>
          </div>
        </motion.div>
      </div>

      {/* Smooth Image Section */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.19, 1, 0.22, 1] }}
        className="max-w-7xl mx-auto px-6 mt-20 w-full"
      >
        <div className="relative aspect-[16/8] w-full bg-muted shadow-2xl overflow-hidden rounded-[2rem] md:rounded-[4rem]">
          <Image
            src="/images/hero.png"
            alt="Elegant Fashion Portfolio Hero"
            fill
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
        </div>
      </motion.div>
    </section>
  )
}
