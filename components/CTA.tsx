"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-gym-gold-dark via-gym-gold to-[#332500] relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-multiply" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 blur-[100px] rounded-full" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white mb-6 leading-tight">
          Ready to Get <br /> Stronger?
        </h2>
        <p className="text-white/80 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto">
          Join Pune's premier fitness community today. Take the first step towards a healthier, stronger, and more confident you.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            href="#contact"
            className="w-full sm:w-auto bg-white text-gym-gold-dark px-10 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center gap-2 group"
          >
            Join Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#location"
            className="w-full sm:w-auto bg-black/20 text-white border border-white/30 px-10 py-5 rounded-sm font-bold uppercase tracking-widest hover:bg-black/40 transition-colors duration-300 flex items-center justify-center"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
