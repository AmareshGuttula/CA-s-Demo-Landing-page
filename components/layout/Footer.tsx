"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import AnimatedButton from "@/components/ui/AnimatedButton";

const FOOTER_LINKS = [
  {
    title: "Company",
    links: [
      { name: "About Us", href: "#" },
      { name: "Our Team", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Contact", href: "#" },
    ],
  },
  {
    title: "Services",
    links: [
      { name: "Strategic Consulting", href: "#" },
      { name: "Audit & Assurance", href: "#" },
      { name: "Risk Management", href: "#" },
      { name: "AI & Data", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "Disclaimer", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-section-dark pt-16 pb-8 relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          {/* Logo & Newsletter */}
          <div className="lg:col-span-5">
            <Link href="/" className="flex items-center gap-2 mb-8 group">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12">
                <span className="text-accent-foreground font-black text-xl">W</span>
              </div>
              <span className="text-2xl font-bold tracking-tighter text-white">WELWAAT</span>
            </Link>
            <p className="text-white/60 text-lg max-w-sm mb-8 leading-relaxed">
              We empower industry leaders to navigate uncertainty and achieve sustainable growth through strategic excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Join our newsletter"
                className="flex-grow px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white focus:outline-none focus:border-accent transition-all"
              />
              <AnimatedButton variant="accent" size="md">
                Subscribe
              </AnimatedButton>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            {FOOTER_LINKS.map((group) => (
              <div key={group.title}>
                <h6 className="text-white font-bold mb-6 uppercase tracking-widest text-xs opacity-40">
                  {group.title}
                </h6>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-white/60 hover:text-accent transition-colors flex items-center gap-2 group"
                      >
                        {link.name}
                        <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-white/40 text-sm">
            © 2026 Welwaat Consulting. All rights reserved. Built for excellence.
          </p>
          <div className="flex items-center gap-6">
            {[Linkedin, Twitter, Facebook, Instagram].map((Icon, i) => (
              <Link
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:bg-white hover:text-primary transition-all duration-300"
              >
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
