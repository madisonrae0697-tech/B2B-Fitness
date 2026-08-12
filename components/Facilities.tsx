"use client";

import Image from "next/image";
import { business } from "@/data/business";
import { motion } from "motion/react";

export function Facilities() {
  const facilities = [
    { name: "Free Weights Zone", image: business.images[1], span: "md:col-span-2 md:row-span-2" },
    { name: "Cardio Section", image: business.images[4], span: "md:col-span-1 md:row-span-1" },
    { name: "CrossFit Area", image: business.images[3], span: "md:col-span-1 md:row-span-1" },
    { name: "Personal Training", image: business.images[2], span: "md:col-span-2 md:row-span-1" },
  ];

  return (
    <section id="facilities" className="py-24 bg-gym-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-gym-gold" />
              <span className="text-gym-gold font-bold uppercase tracking-widest text-sm">
                Premium Facilities
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
              Equipped for <br />
              <span className="gradient-text">Excellence</span>
            </h2>
          </div>
          <p className="text-gray-400 max-w-sm font-light">
            Experience world-class equipment in a clean, high-energy environment designed for optimal performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[250px]">
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative group rounded-sm overflow-hidden ${facility.span}`}
            >
              <Image
                src={facility.image}
                alt={facility.name}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              
              {/* Border glow effect on hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-gym-gold/50 transition-colors duration-300 pointer-events-none" />

              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-2xl font-bold uppercase tracking-widest text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {facility.name}
                </h3>
                <div className="h-1 w-12 bg-gym-gold mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
