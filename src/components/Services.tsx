"use client"

import { motion } from "framer-motion"
import { Scissors, Palette, Users, MessageSquare } from "lucide-react"

const services = [
  {
    icon: Scissors,
    title: "Fashion Design",
    description: "Full-scale collection development from technical concept to production oversight."
  },
  {
    icon: Palette,
    title: "Bespoke Couture",
    description: "One-of-a-kind designs tailored for your most significant life milestones."
  },
  {
    icon: Users,
    title: "Collaborations",
    description: "Strategic creative partnership for established and emerging syar'i brands."
  },
  {
    icon: MessageSquare,
    title: "Consultation",
    description: "Professional guidance on market alignment and syar'i design principles."
  }
]

export function Services() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="uppercase tracking-[0.3em] text-primary text-[10px] font-bold mb-4 block underline decoration-primary/20 underline-offset-8">Our Expertise</span>
          <h2 className="font-serif text-4xl md:text-5xl">Design Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.19, 1, 0.22, 1] }}
              className="bg-background p-10 rounded-[2.5rem] border border-muted/50 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-700 group text-center"
            >
              <div className="w-20 h-20 bg-muted/50 flex items-center justify-center mx-auto mb-8 rounded-full group-hover:bg-primary group-hover:text-white transition-all duration-700 ease-in-out">
                <service.icon strokeWidth={1.5} size={32} />
              </div>
              <h3 className="font-serif text-xl mb-4 tracking-tight leading-relaxed">{service.title}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed font-light">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
