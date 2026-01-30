"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import Link from "next/link"

const projects = [
  {
    id: 1,
    title: "Eternal Syar'i Collection",
    category: "Formal / Syar'i",
    image: "/images/portfolio-1.png",
    slug: "eternal-syari"
  },
  {
    id: 2,
    title: "Modern Minimalist Daily",
    category: "Daily Wear",
    image: "/images/portfolio-2.png",
    slug: "modern-daily"
  },
  {
    id: 3,
    title: "The Golden Thread",
    category: "Custom Brand Collection",
    image: "/images/portfolio-1.png",
    slug: "golden-thread"
  },
  {
    id: 4,
    title: "Urban Hijab Style",
    category: "Daily Wear",
    image: "/images/portfolio-2.png",
    slug: "urban-hijab"
  }
]

export function PortfolioGrid() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="uppercase tracking-[0.3em] text-primary text-[10px] font-bold mb-4 block">Selected Works</span>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight">Featured Portfolio</h2>
          </div>
          <Link href="/portfolio" className="group flex items-center gap-4 text-xs uppercase tracking-widest font-bold hover:text-primary transition-all">
            View All Projects
            <span className="w-12 h-[1px] bg-primary group-hover:w-16 transition-all duration-500" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.19, 1, 0.22, 1] }}
              className="group"
            >
              <Link href={`/portfolio/${project.slug}`} className="block relative aspect-[4/5] overflow-hidden rounded-[2rem] md:rounded-[3rem] mb-8 bg-muted">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center">
                   <div className="bg-white/80 backdrop-blur-md px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold text-charcoal shadow-lg">View Detail</div>
                </div>
              </Link>
              <div className="flex flex-col space-y-2 px-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-primary/60 font-medium italic">{project.category}</span>
                <h3 className="font-serif text-2xl group-hover:text-primary transition-colors cursor-pointer">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
