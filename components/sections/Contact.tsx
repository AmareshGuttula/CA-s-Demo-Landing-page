"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedButton from "@/components/ui/AnimatedButton";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-12 bg-transparent relative overflow-hidden" id="contact">
      {/* Architectural Grid */}
      <div className="absolute inset-0 grid-pattern pointer-events-none -z-10" />
      <div className="container mx-auto px-6 max-w-[1200px] relative z-10">
        <div className="bg-section-dark rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl">
          <div className="grid lg:grid-cols-5">
            {/* Left Info (40%) */}
            <div className="lg:col-span-2 bg-card dark:bg-[#0c1311] p-8 md:p-14 flex flex-col justify-between">
              <div>
                <div className="inline-flex px-4 py-1.5 rounded-full bg-primary/5 dark:bg-white/5 text-accent text-[10px] font-black uppercase tracking-widest mb-10">
                  Connect
                </div>
                <h2 className="text-5xl font-bold text-primary dark:text-white leading-[1.1] tracking-tight mb-12">
                  Get in <br /> touch
                </h2>
                
                <div className="space-y-10">
                  <div className="flex items-start gap-5 group">
                    <div className="w-12 h-12 bg-primary/5 dark:bg-white/5 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <h5 className="font-bold text-primary dark:text-white text-base mb-1">Global HQ</h5>
                      <p className="text-primary/40 dark:text-white/40 text-sm leading-relaxed">24 St James's Square, London</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group">
                    <div className="w-12 h-12 bg-primary/5 dark:bg-white/5 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                      <Phone size={22} />
                    </div>
                    <div>
                      <h5 className="font-bold text-primary dark:text-white text-base mb-1">Phone</h5>
                      <p className="text-primary/40 dark:text-white/40 text-sm leading-relaxed">+44 20 7123 4567</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group">
                    <div className="w-12 h-12 bg-primary/5 dark:bg-white/5 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                      <MessageCircle size={22} />
                    </div>
                    <div>
                      <h5 className="font-bold text-accent text-base mb-1">WhatsApp</h5>
                      <p className="text-primary/40 dark:text-white/40 text-sm leading-relaxed">+44 7123 456789</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group">
                    <div className="w-12 h-12 bg-primary/5 dark:bg-white/5 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                      <Mail size={22} />
                    </div>
                    <div>
                      <h5 className="font-bold text-primary dark:text-white text-base mb-1">Email</h5>
                      <p className="text-primary/40 dark:text-white/40 text-sm leading-relaxed">hello@welwaat.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-primary/10 dark:border-white/5">
                <p className="text-primary/30 dark:text-white/30 text-[10px] leading-relaxed uppercase tracking-widest font-black">
                  Response time: <span className="text-accent">Within 24 Hours</span>
                </p>
              </div>
            </div>

            {/* Right Form (60%) */}
            <div className="lg:col-span-3 p-8 md:p-14 bg-white/50 dark:bg-[#080d0c] border-l border-primary/10 dark:border-white/5">
              <div className="mb-10">
                <h3 className="text-2xl font-bold text-primary dark:text-white mb-2">Send us a message</h3>
                <p className="text-primary/40 dark:text-white/40 text-sm">We'll get back to you as soon as possible.</p>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-primary/30 dark:text-white/30 ml-1 uppercase tracking-widest">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-6 py-4 rounded-xl bg-primary/5 dark:bg-white/5 border border-primary/10 dark:border-white/10 text-primary dark:text-white placeholder:text-primary/20 dark:placeholder:text-white/20 focus:outline-none focus:border-accent transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-primary/30 dark:text-white/30 ml-1 uppercase tracking-widest">Email Address</label>
                    <input
                      type="email"
                      placeholder="john@company.com"
                      className="w-full px-6 py-4 rounded-xl bg-primary/5 dark:bg-white/5 border border-primary/10 dark:border-white/10 text-primary dark:text-white placeholder:text-primary/20 dark:placeholder:text-white/20 focus:outline-none focus:border-accent transition-all text-sm"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-primary/30 dark:text-white/30 ml-1 uppercase tracking-widest">Subject</label>
                  <input
                    type="text"
                    placeholder="Strategic Consulting"
                    className="w-full px-6 py-4 rounded-xl bg-primary/5 dark:bg-white/5 border border-primary/10 dark:border-white/10 text-primary dark:text-white placeholder:text-primary/20 dark:placeholder:text-white/20 focus:outline-none focus:border-accent transition-all text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-primary/30 dark:text-white/30 ml-1 uppercase tracking-widest">Message</label>
                  <textarea
                    rows={4}
                    placeholder="How can we help you?"
                    className="w-full px-6 py-4 rounded-xl bg-primary/5 dark:bg-white/5 border border-primary/10 dark:border-white/10 text-primary dark:text-white placeholder:text-primary/20 dark:placeholder:text-white/20 focus:outline-none focus:border-accent transition-all resize-none text-sm"
                  />
                </div>

                <div className="pt-4">
                  <AnimatedButton 
                    variant="accent" 
                    className="w-full md:w-auto px-12 py-4 rounded-full font-bold text-accent-foreground group transition-all duration-300"
                  >
                    <span className="flex items-center gap-3">
                      Send Message 
                      <Send size={20} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </AnimatedButton>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
