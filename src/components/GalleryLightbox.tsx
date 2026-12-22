import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { Camera, X, ArrowLeft, ArrowRight, Eye, Sparkles } from 'lucide-react';

export default function GalleryLightbox() {
  const [activeImageIdx, setActiveImageIdx] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setActiveImageIdx(index);
  };

  const closeLightbox = () => {
    setActiveImageIdx(null);
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeImageIdx !== null) {
      setActiveImageIdx((activeImageIdx + 1) % GALLERY_ITEMS.length);
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeImageIdx !== null) {
      setActiveImageIdx(
        (activeImageIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
      );
    }
  };

  return (
    <section id="experience" className="py-24 bg-[#141414] relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Gallery Intro Layout */}
        <div className="flex flex-col lg:flex-row items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 text-luxury-gold text-xs uppercase tracking-[0.2em] font-bold mb-3">
              <Camera className="h-4 w-4" /> Visual Masterpieces
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-cream">
              The Phynies Kitchen <span className="gold-gradient-text">Gallery</span>
            </h2>
            <p className="text-luxury-cream/70 font-sans mt-4">
              Enter our visual sanctuary. Feast your eyes on authentic texture closeups, our modern West African minimalist interior, and exquisite culinary art prepared for our esteemed guests.
            </p>
          </div>
          <div className="flex items-center gap-1.5 border border-luxury-gold/20 bg-luxury-dark/40 px-4 py-2 rounded-full">
            <Sparkles className="h-3.5 w-3.5 text-luxury-gold" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#FFFDF5]">Click any frame for Lightbox</span>
          </div>
        </div>

        {/* Masonry-Style Grid Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.div
              layoutId={`gallery-card-${item.id}`}
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="break-inside-avoid relative overflow-hidden rounded-2xl glass-card border border-luxury-gold/15 group cursor-zoom-in group"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <div className="relative overflow-hidden w-full h-auto">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                
                {/* Visual Glass Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-6">
                  <span className="text-luxury-gold text-xs font-mono uppercase tracking-widest mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-luxury-cream flex items-center gap-2">
                    {item.title} <Eye className="h-4 w-4 text-luxury-gold" />
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox full-screen modal */}
      <AnimatePresence>
        {activeImageIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-luxury-black/95 p-4 md:p-10"
          >
            {/* Close trigger button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-luxury-dark border border-luxury-gold/30 text-luxury-cream hover:text-luxury-gold transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Slider triggers */}
            <button
              onClick={prevImage}
              className="absolute left-4 md:left-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-luxury-dark/80 border border-luxury-gold/30 text-luxury-cream hover:text-luxury-gold transition-all hover:scale-105"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 md:right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-luxury-dark/80 border border-luxury-gold/30 text-luxury-cream hover:text-luxury-gold transition-all hover:scale-105"
            >
              <ArrowRight className="h-5 w-5" />
            </button>

            {/* Lightbox photo frame content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[80vh] flex flex-col items-center gap-4"
            >
              <img
                src={GALLERY_ITEMS[activeImageIdx].image}
                alt={GALLERY_ITEMS[activeImageIdx].alt}
                className="max-h-[75vh] max-w-full rounded-2xl object-contain border border-luxury-gold/20 shadow-2xl"
              />
              <div className="text-center font-sans">
                <span className="text-xs uppercase tracking-[0.2em] text-luxury-gold font-bold">
                  {GALLERY_ITEMS[activeImageIdx].category}
                </span>
                <h3 className="text-lg font-serif text-luxury-cream font-bold mt-1">
                  {GALLERY_ITEMS[activeImageIdx].title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
