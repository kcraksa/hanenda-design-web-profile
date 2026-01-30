"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

const categories = ["All", "Daily Wear", "Formal / Syar'i", "Custom Brand Collection"]

const projects = [
  { id: 1, title: "Eternal Syar'i", category: "Formal / Syar'i", image: "/images/portfolio-1.png", slug: "eternal-syari" },
  { id: 2, title: "Modern Daily", category: "Daily Wear", image: "/images/portfolio-2.png", slug: "modern-daily" },
  { id: 3, title: "The Golden Thread", category: "Custom Brand Collection", image: "/images/portfolio-1.png", slug: "golden-thread" },
  { id: 4, title: "Urban Hijab Style", category: "Daily Wear", image: "/images/portfolio-2.png", slug: "urban-hijab" },
  { id: 5, title: "Sage Elegance", category: "Formal / Syar'i", image: "/images/portfolio-1.png", slug: "sage-elegance" },
  { id: 6, title: "Dusty Rose Abaya", category: "Formal / Syar'i", image: "/images/portfolio-2.png", slug: "dusty-rose" },
]

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory)

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="font-serif text-6xl md:text-8xl mb-12 italic">The Portfolio</h1>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-x-12 gap-y-6 border-b border-muted/20 pb-8 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`uppercase tracking-widest text-sm font-medium transition-all relative pb-2 ${
                  activeCategory === cat ? "text-primary" : "text-foreground/40 hover:text-foreground"
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="underline" 
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-primary" 
                  />
                )}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group"
                >
                  <Link href={`/portfolio/${project.slug}`} className="block">
                    <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-muted">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <span className="bg-white px-6 py-3 text-xs uppercase tracking-widest text-charcoal">View Detail</span>
                      </div>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-2 block">{project.category}</span>
                    <h3 className="font-serif text-2xl group-hover:text-primary transition-colors">{project.title}</h3>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
