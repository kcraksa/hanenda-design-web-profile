"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import Image from "next/image"
import { motion } from "framer-motion"
import { use } from "react"
import Link from "next/link"

export default function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  
  // In a real app, you would fetch data from Supabase here
  const project = {
    title: "Eternal Syar'i Collection",
    category: "Formal / Syar'i",
    year: "2024",
    client: "Ulya Hijab",
    description: "A premium collection focusing on the balance between syar'i principles and high-fashion aesthetics. This collection uses high-quality silk and organza with hand-stitched floral embroidery.",
    concept: "The concept 'Eternal' represents the timeless beauty of modest silhouettes. We wanted to create pieces that feel heritage-driven yet perfectly suited for the modern international stage.",
    images: ["/images/portfolio-1.png", "/images/portfolio-2.png", "/images/portfolio-1.png"]
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Header */}
      <section className="pt-40 pb-20 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
            <div>
              <span className="uppercase tracking-[.3em] text-xs text-primary mb-6 block font-bold">{project.category}</span>
              <h1 className="font-serif text-5xl md:text-8xl mb-4 italic">{project.title}</h1>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 border-l border-muted/50 pl-12">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-foreground/40 block mb-2">Year</span>
                <span className="text-lg font-serif italic">{project.year}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-foreground/40 block mb-2">Client</span>
                <span className="text-lg font-serif italic">{project.client}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-foreground/40 block mb-2">Role</span>
                <span className="text-lg font-serif italic">Lead Designer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Image */}
      <section className="py-12">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="relative aspect-[16/9] overflow-hidden">
             <Image
                src={project.images[0]}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
          </div>
        </div>
      </section>

      {/* Content Columns */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-20">
            <div className="md:col-span-5">
              <h2 className="font-serif text-3xl mb-8 uppercase tracking-widest">The Concept</h2>
              <p className="text-foreground/70 text-lg leading-relaxed mb-8">
                {project.concept}
              </p>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-muted/30 py-4">
                  <span className="text-xs uppercase tracking-widest font-bold">Materials</span>
                  <span className="text-sm font-serif italic italic text-foreground/60">Premium Silk, Tulle, Organza</span>
                </div>
                <div className="flex justify-between border-b border-muted/30 py-4">
                  <span className="text-xs uppercase tracking-widest font-bold">Techniques</span>
                  <span className="text-sm font-serif italic text-foreground/60">Beadwork, Hand Embroidery</span>
                </div>
              </div>
            </div>
            <div className="md:col-span-7">
              <h2 className="font-serif text-3xl mb-8 uppercase tracking-widest">About Project</h2>
              <p className="text-foreground/70 text-xl leading-relaxed italic">
                 {project.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 bg-muted/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="aspect-[4/5] relative bg-muted overflow-hidden">
               <Image
                  src={project.images[1]}
                  alt="Detail 1"
                  fill
                  className="object-cover"
                />
            </div>
            <div className="aspect-[4/5] relative bg-muted overflow-hidden">
               <Image
                  src={project.images[2]}
                  alt="Detail 2"
                  fill
                  className="object-cover"
                />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
