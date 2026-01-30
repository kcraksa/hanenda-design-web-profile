"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Hero } from "@/components/Hero"
import { PortfolioGrid } from "@/components/PortfolioGrid"
import { Services } from "@/components/Services"
import { BrandMarquee } from "@/components/BrandMarquee"
import Link from "next/link"
import { motion } from "framer-motion"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <Hero />
      
      <BrandMarquee />

      {/* About Brief - Smooth & Soft */}
      <section className="py-24 bg-background overflow-hidden border-t border-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative order-2 lg:order-1">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
                className="relative aspect-[4/5] bg-muted shadow-2xl rounded-[3rem] overflow-hidden"
              >
                <div className="absolute inset-0 bg-primary/5 z-10" />
                <div className="flex items-center justify-center h-full text-foreground/20 italic font-serif text-2xl">
                  Rieke Studio Portrait
                </div>
              </motion.div>
            </div>
            <div className="relative order-1 lg:order-2">
              <span className="uppercase tracking-[0.3em] text-primary text-[10px] font-bold mb-6 block italic">The Visionary</span>
              <h2 className="font-serif text-4xl md:text-6xl mb-10 leading-tight tracking-tight">
                Crafting Elegance for <br />
                <span className="italic">Every Muslimah</span>
              </h2>
              <p className="text-foreground/50 text-lg md:text-xl leading-relaxed mb-10 font-light">
                With over a decade of experience in the fashion industry, Rieke specializes in creating 
                sophisticated, high-end modest wear that empowers women while honoring their values.
              </p>
              <Link 
                href="/about" 
                className="inline-flex items-center gap-4 bg-primary/5 px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-primary hover:text-white transition-all duration-500"
              >
                Read Full Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PortfolioGrid />

      <Services />

      {/* CTA Section - Refined Atelier Style */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
            className="bg-accent/30 rounded-[3rem] md:rounded-[5rem] p-12 md:p-24 text-center relative overflow-hidden group"
          >
            {/* Decorative Background Elements */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-1000" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-1000" />

            <div className="max-w-3xl mx-auto relative z-10">
              <span className="uppercase tracking-[0.4em] text-[10px] md:text-xs text-primary font-bold mb-8 block font-sans italic">
                Let's Start a Conversation
              </span>
              <h2 className="font-serif text-5xl md:text-7xl mb-10 leading-[1.1] tracking-tight text-charcoal">
                Ready to bring your <br />
                <span className="italic font-light">Vision to Life?</span>
              </h2>
              <p className="text-foreground/50 text-lg md:text-xl mb-12 leading-relaxed font-light">
                Whether you are launching a new collection or seeking a bespoke masterpiece, 
                I am here to help you navigate the journey of elegant modest fashion.
              </p>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <Link 
                  href="/contact" 
                  className="px-12 py-5 bg-primary text-white uppercase tracking-[0.2em] text-[10px] font-bold rounded-full hover:bg-burgundy hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 transform hover:-translate-y-1"
                >
                  Book a Consultation
                </Link>
                <div className="flex items-center gap-4 text-charcoal/40 text-[10px] uppercase tracking-widest font-bold">
                  <span className="w-8 h-[1px] bg-charcoal/20" />
                  Or Email
                  <a href="mailto:hello@rieke.com" className="text-primary hover:underline italic">hello@rieke.com</a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
