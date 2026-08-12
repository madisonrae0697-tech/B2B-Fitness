"use client";

import Image from "next/image";
import { business } from "@/data/business";
import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-gym-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full rounded-sm overflow-hidden">
              <Image
                src={business.images[1]}
                alt="Gym weights"
                fill
                className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-2 border-gym-gold/30 rounded-sm m-4 z-10 pointer-events-none" />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-8 -right-8 bg-gym-charcoal border border-gym-gold p-6 rounded-sm shadow-2xl hidden md:block glow-gold">
              <div className="text-4xl font-black text-white">100%</div>
              <div className="text-sm font-bold uppercase tracking-widest text-gym-gold mt-1">
                Commitment
              </div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-gym-gold" />
              <span className="text-gym-gold font-bold uppercase tracking-widest text-sm">
                About Our Gym
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6">
              More than just a gym. <br />
              It&apos;s a <span className="gradient-text">Lifestyle.</span>
            </h2>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed font-light">
              {business.aboutText}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {business.amenities.slice(0, 4).map((amenity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gym-gold shrink-0 mt-0.5" />
                  <span className="text-gray-200 font-medium">{amenity}</span>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-white/10 flex items-center gap-6">
              <div>
                <p className="text-sm text-gym-muted uppercase tracking-widest font-bold mb-1">Call for inquiry</p>
                <p className="text-2xl font-black text-white">{business.phone}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
