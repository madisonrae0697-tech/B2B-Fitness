"use client";

import Image from "next/image";
import { business } from "@/data/business";
import { motion } from "motion/react";
import { Maximize2 } from "lucide-react";

export function Gallery() {
  const displayImages = business.images.slice(0, 5); // 1 large, 4 small

  return (
    <section className="py-24 bg-gym-charcoal border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
            See the <span className="gradient-text">Action</span>
          </h2>
          <p className="text-gray-400 text-lg font-light">
            Take a look inside our facility and see where champions are made.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Large Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative h-[400px] md:h-[616px] group rounded-sm overflow-hidden"
          >
            <Image
              src={displayImages[0]}
              alt="Gym Overview"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gym-gold/0 group-hover:bg-gym-gold/20 transition-colors duration-300 mix-blend-multiply" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-gym-dark/80 p-3 rounded-full border border-white/10 backdrop-blur-sm">
                <Maximize2 className="w-6 h-6 text-white" />
              </div>
            </div>
          </motion.div>

          {/* Grid of 4 Small Images */}
          <div className="grid grid-cols-2 gap-4 h-[400px] md:h-[616px]">
            {displayImages.slice(1, 5).map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative group rounded-sm overflow-hidden"
              >
                <Image
                  src={img}
                  alt={`Gallery Image ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gym-gold/0 group-hover:bg-gym-gold/20 transition-colors duration-300 mix-blend-multiply" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
