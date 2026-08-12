"use client";

import { business } from "@/data/business";
import { Star, MapPin, Clock, Phone } from "lucide-react";

export function TrustBar() {
  const items = [
    {
      icon: <Star className="w-6 h-6 text-gym-gold" fill="currentColor" />,
      title: `${business.rating} Google Rating`,
      subtitle: `Based on ${business.reviewCount}+ reviews`,
    },
    {
      icon: <MapPin className="w-6 h-6 text-gym-gold" />,
      title: "Prime Location",
      subtitle: business.address.split(",")[0],
    },
    {
      icon: <Clock className="w-6 h-6 text-gym-gold" />,
      title: "Flexible Hours",
      subtitle: business.openingHours[0].hours,
    },
    {
      icon: <Phone className="w-6 h-6 text-gym-gold" />,
      title: "Call Us Now",
      subtitle: business.phone,
    }
  ];

  return (
    <section className="relative z-20 -mt-16 sm:-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
      <div className="bg-gym-charcoal border border-white/5 rounded-sm p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {items.map((item, index) => (
            <div 
              key={index} 
              className={`flex flex-col items-center text-center px-4 ${index !== 0 ? 'pt-8 sm:pt-0' : ''}`}
            >
              <div className="bg-gym-gray w-12 h-12 rounded-full flex items-center justify-center mb-4 border border-white/5">
                {item.icon}
              </div>
              <h3 className="font-bold text-lg text-white mb-1">{item.title}</h3>
              <p className="text-sm text-gym-muted font-medium">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
