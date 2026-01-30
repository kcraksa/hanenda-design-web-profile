import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Scissors, Palette, Users, MessageSquare, ArrowRight } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Scissors,
    title: "Fashion Design",
    price: "Starting from IDR 15M",
    description: "Complete design services from concept sketching to pattern making and production oversight. Ideal for brands looking for a professional creative partner.",
    highlights: ["Concept Development", "Technical Sketches", "Material Selection", "Production Management"]
  },
  {
    icon: Palette,
    title: "Custom Bespoke",
    price: "Custom Quote",
    description: "Exclusive, one-of-a-kind designs for your most special moments. Whether it's a syar'i wedding gown or a gala opening, we craft it to perfection.",
    highlights: ["Personal Consultation", "Body Measurement", "Hand-stitched Details", "Fitting Sessions"]
  },
  {
    icon: Users,
    title: "Brand Collaboration",
    price: "Per Collection",
    description: "Collaborative capsules where my design DNA meets your brand's vision. Perfect for seasonal drops or limited edition syar'i essentials.",
    highlights: ["Co-branding Rights", "Trend Alignment", "Marketing Support", "Quality Assurance"]
  },
  {
    icon: MessageSquare,
    title: "Design Consultation",
    price: "Starting from IDR 5M",
    description: "Professional advice for emerging designers and fashion startups on market positioning, syar'i design principles, and brand identity.",
    highlights: ["Market Analysis", "Portfolio Review", "Sourcing Advice", "Identity Workshop"]
  }
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-40 pb-20 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="uppercase tracking-[.3em] text-xs text-primary mb-6 block font-bold">What I Offer</span>
          <h1 className="font-serif text-5xl md:text-8xl mb-4 italic">Services & Expertise</h1>
          <p className="max-w-2xl mx-auto text-foreground/50 text-lg leading-relaxed mt-8">
            Providing high-end fashion design solutions for brands and individuals who value elegance, 
            craftsmanship, and the principles of modest beauty.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {services.map((service, i) => (
              <div key={i} className="group p-8 md:p-12 border border-muted/20 hover:border-primary/50 transition-all duration-500 bg-background relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 text-muted/30 group-hover:text-primary/20 transition-colors">
                  <service.icon size={120} strokeWidth={0.5} />
                </div>
                
                <span className="text-xs tracking-widest text-primary font-bold mb-4 block uppercase font-sans">0{i + 1}</span>
                <h2 className="font-serif text-3xl md:text-4xl mb-6 group-hover:text-primary transition-colors">{service.title}</h2>
                <p className="text-foreground/40 text-sm mb-8 font-sans">{service.price}</p>
                
                <p className="text-foreground/70 text-lg leading-relaxed mb-10 max-w-md">
                  {service.description}
                </p>

                <ul className="space-y-4 mb-12">
                   {service.highlights.map((h, j) => (
                     <li key={j} className="flex items-center gap-4 text-sm uppercase tracking-widest font-medium">
                       <span className="w-2 h-2 bg-primary rounded-full" />
                       {h}
                     </li>
                   ))}
                </ul>

                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-4 text-sm uppercase tracking-widest font-bold group-hover:gap-6 transition-all"
                >
                  Book Service <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
