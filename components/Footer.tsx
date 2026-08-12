"use client";

import { business } from "@/data/business";
import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gym-dark pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <Link href="#home" className="inline-block mb-6">
              <span className="text-2xl font-black tracking-tighter uppercase">
                {business.name.split(" ")[0]}
                <span className="text-gym-gold">{business.name.split(" ").slice(1).join(" ")}</span>
              </span>
            </Link>
            <p className="text-gray-400 font-light text-sm leading-relaxed mb-6">
              {business.description}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gym-charcoal border border-white/10 rounded-sm flex items-center justify-center text-white hover:bg-gym-gold hover:border-gym-gold transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-gym-charcoal border border-white/10 rounded-sm flex items-center justify-center text-white hover:bg-gym-gold hover:border-gym-gold transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Facilities", "Reviews"].map((link) => (
                <li key={link}>
                  <Link href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-gym-gold transition-colors text-sm font-medium">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Programs</h4>
            <ul className="space-y-3">
              {business.services.slice(0, 5).map((service) => (
                <li key={service.name}>
                  <span className="text-gray-400 text-sm font-medium">
                    {service.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gym-gold shrink-0" />
                <span className="text-gray-400 text-sm leading-relaxed">{business.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gym-gold shrink-0" />
                <span className="text-gray-400 text-sm">{business.phone}</span>
              </li>
            </ul>
            
            <div className="mt-6">
              <Link
                href={business.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-widest text-gym-gold hover:text-white transition-colors flex items-center gap-2"
              >
                View on Google Maps →
              </Link>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} {business.name}. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
