"use client";

import { business } from "@/data/business";
import { Dumbbell, Activity, UserCheck, Flame, Wind, Users } from "lucide-react";
import { motion } from "motion/react";

const iconMap: Record<string, React.ElementType> = {
  Dumbbell,
  Activity,
  UserCheck,
  Flame,
  Wind,
  Users
};

export function Services() {
  return (
    <section id="services" className="py-24 bg-gym-charcoal relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gym-gold/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-gym-gold" />
            <span className="text-gym-gold font-bold uppercase tracking-widest text-sm">
              Our Programs
            </span>
            <div className="h-px w-8 bg-gym-gold" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
            Push Your <span className="gradient-text">Limits</span>
          </h2>
          <p className="text-gray-400 text-lg font-light">
            We offer a wide variety of fitness programs designed to help you reach your maximum potential, whether you are a beginner or a pro athlete.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {business.services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Dumbbell;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-gym-gray border border-white/5 p-8 rounded-sm hover:border-gym-gold/30 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gym-gold/5 rounded-full blur-3xl group-hover:bg-gym-gold/10 transition-colors" />
                
                <div className="mb-6 inline-flex p-4 rounded-sm bg-gym-charcoal border border-white/5 text-gym-gold group-hover:bg-gym-gold group-hover:text-white transition-colors duration-300">
                  <IconComponent className="w-8 h-8" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">
                  {service.name}
                </h3>
                
                <p className="text-gray-400 font-light leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
