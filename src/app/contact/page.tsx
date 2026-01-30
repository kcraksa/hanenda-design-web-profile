import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Instagram, Mail, Phone, MessageCircle } from "lucide-react"

export default function Contact() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-40 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div>
              <span className="uppercase tracking-[0.3em] text-xs text-primary mb-6 block font-bold">Get In Touch</span>
              <h1 className="font-serif text-6xl md:text-8xl mb-8 italic">Let's Create Together</h1>
              <p className="text-foreground/60 text-lg leading-relaxed mb-12 max-w-md">
                I am always open to new collaborations, bespoke design inquiries, and brand consultations. 
                Please fill out the form or reach out directly via my socials.
              </p>

              <div className="space-y-8">
                <a href="mailto:rieke.studio@gmail.com" className="flex items-center gap-6 group">
                  <div className="w-12 h-12 bg-muted flex items-center justify-center rounded-full group-hover:bg-primary group-hover:text-white transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-foreground/40 block mb-1">Email Me</span>
                    <span className="text-lg font-medium">rieke.studio@gmail.com</span>
                  </div>
                </a>

                <a href="https://wa.me/6281234567890" target="_blank" className="flex items-center gap-6 group">
                  <div className="w-12 h-12 bg-muted flex items-center justify-center rounded-full group-hover:bg-primary group-hover:text-white transition-all">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-foreground/40 block mb-1">WhatsApp</span>
                    <span className="text-lg font-medium">+62 812 3456 7890</span>
                  </div>
                </a>

                <a href="https://instagram.com" target="_blank" className="flex items-center gap-6 group">
                  <div className="w-12 h-12 bg-muted flex items-center justify-center rounded-full group-hover:bg-primary group-hover:text-white transition-all">
                    <Instagram size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-foreground/40 block mb-1">Instagram</span>
                    <span className="text-lg font-medium">@rieke.studio</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-muted/30 p-8 md:p-12 border border-muted/20">
              <h2 className="font-serif text-3xl mb-10 leading-relaxed italic">Inquiry Form</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-tighter font-bold">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Jane Doe"
                      className="w-full bg-background border-b border-muted/50 p-4 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-tighter font-bold">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="jane@example.com"
                      className="w-full bg-background border-b border-muted/50 p-4 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-tighter font-bold">Service Type</label>
                  <select className="w-full bg-background border-b border-muted/50 p-4 focus:outline-none focus:border-primary transition-colors appearance-none">
                    <option>Fashion Design (Collection)</option>
                    <option>Custom Bespoke Design</option>
                    <option>Brand Consultation</option>
                    <option>Corporate Collaboration</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-tighter font-bold">Your Message</label>
                  <textarea 
                    rows={6}
                    placeholder="Tell me about your project..."
                    className="w-full bg-background border-b border-muted/50 p-4 focus:outline-none focus:border-primary transition-colors resize-none"
                  ></textarea>
                </div>
                <button className="w-full bg-primary text-white py-5 uppercase tracking-[0.3em] font-bold text-xs hover:bg-burgundy transition-all duration-300 mt-4">
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
