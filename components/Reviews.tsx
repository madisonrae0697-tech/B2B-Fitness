"use client";

import { business } from "@/data/business";
import { Star, Quote } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-gym-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-gym-gold" />
              <span className="text-gym-gold font-bold uppercase tracking-widest text-sm">
                Real Results
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
              Don't just take <br />
              <span className="gradient-text">Our Word for it</span>
            </h2>
          </div>
          
          <div className="text-right">
            <div className="flex items-center gap-2 mb-2 justify-end">
              <span className="text-3xl font-black text-white">{business.rating}</span>
              <div className="flex gap-1 text-gym-gold">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-5 h-5" fill="currentColor" />
                ))}
              </div>
            </div>
            <p className="text-gray-400 font-medium text-sm">Based on {business.reviewCount} Google Reviews</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {business.reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gym-charcoal p-8 border border-white/5 rounded-sm relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5" />
              <div className="flex gap-1 text-gym-gold mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4" fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-300 font-light leading-relaxed mb-6 relative z-10 italic">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-10 h-10 bg-gym-gray rounded-full flex items-center justify-center font-bold text-gym-gold uppercase">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-bold text-sm uppercase tracking-wider">{review.author}</p>
                  <p className="text-gray-500 text-xs">Google Reviewer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href={business.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-gym-gold text-white hover:bg-gym-gold px-8 py-3 rounded-sm font-bold uppercase tracking-widest text-sm transition-colors duration-300"
          >
            Read All Reviews
          </Link>
        </div>
      </div>
    </section>
  );
}
