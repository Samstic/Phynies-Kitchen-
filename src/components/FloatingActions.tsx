import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, PhoneCall } from 'lucide-react';

interface FloatingActionsProps {
  onOpenOrder: () => void;
}

export default function FloatingActions({ onOpenOrder }: FloatingActionsProps) {
  
  const handleContactClick = (e: React.MouseEvent) => {
    // Check if user is on mobile to open phone dialer vs smooth scroll on desktop
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) || window.innerWidth < 768;

    if (isMobile) {
      window.location.href = 'tel:+2348024496408';
    } else {
      e.preventDefault();
      const element = document.querySelector('#contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-40 w-max max-w-[90vw] font-sans">
      {/* Centered Floating Buttons Container */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onOpenOrder}
        className="bg-luxury-red text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-2xl flex items-center gap-3 border border-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-widest cursor-pointer group"
      >
        <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
        <ShoppingBag className="h-4 w-4 shrink-0 transition-transform group-hover:rotate-12" />
        <span>Order Now</span>
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleContactClick}
        className="bg-white/10 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-2xl flex items-center gap-3 border border-white/10 backdrop-blur-md hover:bg-white/20 transition-all text-xs font-bold uppercase tracking-widest cursor-pointer group"
      >
        <PhoneCall className="h-4 w-4 shrink-0 text-luxury-gold" />
        <span>Contact Us</span>
      </motion.button>
    </div>
  );
}
