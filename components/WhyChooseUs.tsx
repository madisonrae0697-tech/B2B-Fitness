"use client";

import { motion } from "motion/react";
import { business } from "@/data/business";
import { ShieldCheck, Trophy, Target, Clock, Dumbbell, Sparkles } from "lucide-react";

export function WhyChooseUs() {
  const reasons = [
    { icon: Trophy, title: "Expert Trainers", desc: "Our certified coaches ensure you have the proper form and motivation." },
    { icon: ShieldCheck, title: "Premium Equipment", desc: "Top-of-the-line machines and free weights for all muscle groups." },
    { icon: Clock, title: "Flexible Hours", desc: "Open early and late to fit perfectly into your busy schedule." },
    { icon: Sparkles, title: "Clean Environment", desc: "Strict hygiene protocols to keep the facility safe and sanitized." },
    { icon: Target, title: "Goal Oriented", desc: "Structured programs designed specifically for your personal targets." },
    { icon: Dumbbell, title: "Great Community", desc: "A supportive, high-energy atmosphere that keeps you coming back." },
  ];

  return (
    <section className="py-24 bg-gym-charcoal border-y border-white/5 relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gym-gold/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
            Why Choose <span className="text-gym-gold">{business.name}</span>?
          </h2>
          <p className="text-gray-400 text-lg font-light">
            We don't just provide equipment; we provide an environment engineered for your success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex gap-5"
            >
              <div className="shrink-0 mt-1">
                <div className="w-14 h-14 bg-gym-gray border border-white/10 rounded-sm flex items-center justify-center text-gym-gold glow-gold">
                  <reason.icon className="w-6 h-6" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wide">
                  {reason.title}
                </h3>
                <p className="text-gray-400 font-light leading-relaxed text-sm">
                  {reason.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
