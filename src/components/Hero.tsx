import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Flame, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onOpenOrder: () => void;
  onExploreMenu: () => void;
}

export default function Hero({ onOpenOrder, onExploreMenu }: HeroProps) {
  // Generate random particles for golden spicy floating seeds
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: Math.random() * 6 + 6,
  }));

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-luxury-black">
      {/* Cinematic Image Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.45 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuB_KKaOGgGYhs2PATXfwVyO-4w4gkMFjXaVCEzoH0UuJFzCT58vMhkaltxxroCCo_hkIah47Od2NjuUK5So0zpXrm9QnSMOKN1IfxSdn9yzjIprPoBcrB16_H1kJFNHKdPvueYNtxZGWQskNHYmxQmP-4ET1kug9ZLzi6RTYCOV5_hzBsuEEft9tpNanVFLOSXb7icO5zhrbnWLP8KHPPTQsRtUwjAYMeDLX9dM8f_SmZxe3KxZ4d5_e5MMg3yIC2cjsL3TQm6W5ReR')`,
          }}
        />
        {/* Shadow & Red/Gold Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/40 to-transparent" />
        <div className="absolute inset-0 bg-luxury-red/10 mix-blend-overlay" />
      </div>

      {/* Floating Sparkles & Spice Seeds */}
      <div className="absolute inset-0 z-1 pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-gradient-to-t from-luxury-gold to-yellow-500 opacity-60 filter blur-[1px]"
            style={{
              width: p.size,
              height: p.size,
              left: p.left,
              top: p.top,
            }}
            animate={{
              y: [0, -120, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Main Container Content */}
      <div className="relative z-10 w-full max-w-7xl px-6 md:px-12 pt-28 pb-20 text-center md:text-left flex flex-col items-center md:items-start text-luxury-cream">
        
        {/* Heritage Label Badge */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md mb-8"
        >
          <Flame className="h-4 w-4 text-luxury-gold animate-pulse" />
          <span className="text-[11px] font-bold tracking-[0.3em] text-luxury-gold uppercase font-sans">
            Welcome to Excellence
          </span>
        </motion.div>

        {/* Cinematic Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl italic leading-none text-white mb-6"
        >
          A Symphony of <br />
          <span className="text-luxury-gold not-italic font-bold uppercase tracking-tight block mt-2">
            Modern Nigerian
          </span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="max-w-2xl text-base sm:text-lg text-white/80 font-light mb-12 leading-relaxed italic font-serif"
        >
          Experience the perfect fusion of cultural heritage and contemporary culinary artistry in the heart of Lagos. Discover home-grown Nigerian cuisine recreated for the modern epicurean.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto"
        >
          <button
            onClick={onOpenOrder}
            className="w-full sm:w-auto px-8 py-4 text-sm font-bold tracking-widest uppercase text-white rounded-full red-button-glow transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            Order Premium Menu <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          
          <button
            onClick={onExploreMenu}
            className="w-full sm:w-auto px-8 py-4 text-sm font-bold tracking-widest uppercase text-luxury-cream hover:text-luxury-gold rounded-full bg-luxury-dark/40 border border-luxury-gold/30 backdrop-blur-md hover:border-luxury-gold duration-300 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            Explore Cuisine
          </button>
        </motion.div>
      </div>

      {/* Bounce Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-50">
        <span className="text-[9px] uppercase tracking-[0.3em] text-luxury-gold font-sans">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          <ArrowDown className="h-4 w-4 text-luxury-gold" />
        </motion.div>
      </div>
    </section>
  );
}
