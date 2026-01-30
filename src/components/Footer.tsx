"use client"

import Link from "next/link"
import { Instagram, Mail, Phone, ArrowUp, ArrowRight } from "lucide-react"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-background pt-32 pb-12 border-t border-muted relative overflow-hidden">
      {/* Decorative Subtle Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          
          {/* Brand Info */}
          <div className="md:col-span-12 lg:col-span-5">
            <Link href="/" className="group inline-block mb-10">
              <span className="font-serif text-4xl tracking-tighter block group-hover:italic transition-all duration-500">
                Rieke<span className="text-primary">.</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.5em] text-foreground/40 font-bold block mt-2">
                Haute Couture Modeste
              </span>
            </Link>
            <p className="text-foreground/50 text-xl leading-relaxed mb-12 max-w-md font-light italic">
              "Redefining elegance through the lens of faith and master craftsmanship."
            </p>
            <div className="flex gap-4">
              {[Instagram, Mail, Phone].map((Icon, i) => (
                <a 
                  key={i}
                  href="#" 
                  className="w-12 h-12 rounded-full border border-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all duration-500 transform hover:-translate-y-1"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 lg:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary mb-10">Creative</h4>
            <ul className="space-y-6">
              {[
                { label: "The Story", href: "/about" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "Atelier Services", href: "/services" },
                { label: "Collaborations", href: "/portfolio" }
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-foreground/60 hover:text-primary transition-all duration-300 flex items-center group">
                    <span className="w-0 group-hover:w-4 h-px bg-primary mr-0 group-hover:mr-3 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Studio */}
          <div className="md:col-span-4 lg:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary mb-10">The Studio</h4>
            <ul className="space-y-6 text-sm text-foreground/60 font-light">
              <li className="leading-relaxed">
                Jl. Senopati No. 12<br />
                Jakarta Selatan, 12190<br />
                Indonesia
              </li>
              <li>rieke.studio@gmail.com</li>
              <li>+62 812 3456 7890</li>
            </ul>
          </div>

          {/* Newsletter / Join */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary mb-10">Newsletter</h4>
            <p className="text-sm text-foreground/50 mb-0 leading-relaxed font-light mb-8">
              Subscribe for exclusive collection drops and fashion insights.
            </p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Email Address"
                className="w-full bg-muted/50 border-b border-muted py-4 px-4 text-sm focus:outline-none focus:border-primary transition-all font-light italic"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-primary hover:translate-x-2 transition-transform duration-300">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-muted flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-12">
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/40 font-bold">
              © {new Date().getFullYear()} RIEKE STUDIO.
            </p>
            <div className="flex gap-8">
              <Link href="/privacy" className="text-[10px] uppercase tracking-[0.2em] text-foreground/40 hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="text-[10px] uppercase tracking-[0.2em] text-foreground/40 hover:text-primary transition-colors">Terms of Service</Link>
            </div>
          </div>
          
          <button 
             onClick={scrollToTop}
             className="w-12 h-12 rounded-full border border-muted flex items-center justify-center group hover:bg-charcoal hover:text-white transition-all duration-700"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Background Decorative Text */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-center pointer-events-none select-none opacity-[0.02]">
         <span className="font-serif text-[25vw] leading-none whitespace-nowrap">RIEKE STUDIO</span>
      </div>
    </footer>
  )
}
