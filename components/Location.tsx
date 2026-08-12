"use client";

import { business } from "@/data/business";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import Link from "next/link";

export function Location() {
  return (
    <section id="location" className="py-24 bg-gym-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-gym-gold" />
              <span className="text-gym-gold font-bold uppercase tracking-widest text-sm">
                Visit Us
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8">
              Find Your <br />
              <span className="gradient-text">New Gym</span>
            </h2>

            <div className="space-y-8 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gym-charcoal border border-white/5 rounded-sm flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-gym-gold" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1 uppercase tracking-wide">Location</h4>
                  <p className="text-gray-400 font-light leading-relaxed max-w-sm">
                    {business.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gym-charcoal border border-white/5 rounded-sm flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-gym-gold" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1 uppercase tracking-wide">Contact</h4>
                  <p className="text-gray-400 font-light leading-relaxed">
                    {business.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gym-charcoal border border-white/5 rounded-sm flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-gym-gold" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-2 uppercase tracking-wide">Hours</h4>
                  <ul className="space-y-1">
                    {business.openingHours.map((hours, idx) => (
                      <li key={idx} className="flex justify-between w-64 border-b border-white/5 pb-1">
                        <span className="text-gray-400 font-light">{hours.day}</span>
                        <span className="text-white font-medium">{hours.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={business.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-gym-gold to-gym-gold-dark text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest text-sm hover:glow-gold-hover transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </Link>
            </div>
          </div>

          <div className="h-[500px] w-full rounded-sm overflow-hidden border border-white/10 glow-gold relative">
            {/* Overlay for aesthetic */}
            <div className="absolute inset-0 bg-gym-gold/5 pointer-events-none z-10" />
            <iframe
              src={business.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(85%)" }} // CSS trick to make map dark
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Gym Location Map"
              className="grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
