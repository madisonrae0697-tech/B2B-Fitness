"use client";

import { business } from "@/data/business";
import { MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 500px
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${business.whatsapp.replace(/\+/g, "").replace(/\s/g, "")}?text=Hi! I would like to know more about ${business.name}.`;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 50 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-[#20bd5a] transition-colors"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-8 h-8" />
          
          {/* Ping animation behind */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75 -z-10 duration-1000" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
