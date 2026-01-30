import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import Image from "next/image"

export default function About() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Header */}
      <section className="pt-40 pb-20 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6">
          <span className="uppercase tracking-[.3em] text-xs text-primary mb-6 block font-bold">Behind the Brand</span>
          <h1 className="font-serif text-5xl md:text-8xl mb-4 italic">The Journey of Rieke</h1>
          <p className="text-foreground/50 text-xl tracking-widest uppercase mb-12">Fashion Designer & Creative Director</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
            <div className="md:col-span-5 relative aspect-[3/4] bg-muted">
               <div className="flex items-center justify-center h-full text-foreground/20 italic font-serif text-2xl">
                Studio Portrait
              </div>
            </div>
            <div className="md:col-span-7 flex flex-col justify-center">
              <h2 className="font-serif text-3xl md:text-4xl mb-8">Design Philosophy</h2>
              <div className="space-y-6 text-foreground/70 text-lg leading-relaxed">
                <p>
                  My approach to fashion is rooted in the belief that modesty and elegance are not mutually exclusive. 
                  Every piece I design is a dialogue between tradition and contemporary style, 
                  crafted to make the modern Muslimah feel confident and graceful.
                </p>
                <p>
                  With a background in fine arts and over 10 years of experience designing for Indonesia's leading 
                  syar'i brands, I have developed a signature style characterized by soft palettes, 
                  intricate details, and silhouettes that flow with purpose.
                </p>
                <p>
                  I believe fashion is a form of storytelling. In every collection, I aim to narrate 
                  a story of heritage, faith, and the timeless beauty of Indonesian craftsmanship.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Table */}
      <section className="py-24 bg-muted/10">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-serif text-4xl mb-16 text-center italic">Milestones & Collaborations</h2>
          <div className="max-w-4xl mx-auto border-t border-muted/30">
            {[
              { year: "2024", event: "Creative Director for Ulya Hijab Summer Collection", category: "Brand Collaboration" },
              { year: "2023", event: "Showcased at Jakarta Fashion Week: Modest Evolution", category: "Exhibition" },
              { year: "2022", event: "Bespoke Collection for Jawhara Syar'i Anniversary", category: "Custom Collection" },
              { year: "2020", event: "Established Rieke Design Studio", category: "Milestone" },
            ].map((item, i) => (
              <div key={i} className="py-8 border-b border-muted/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group hover:bg-white/50 px-4 transition-colors">
                <span className="text-primary font-bold tracking-widest text-sm">{item.year}</span>
                <span className="font-serif text-xl group-hover:text-primary transition-colors">{item.event}</span>
                <span className="text-xs uppercase tracking-widest text-foreground/40">{item.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
