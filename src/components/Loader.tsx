import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="loader-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0E0E0E]"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            {/* Logo Mask and Ring */}
            <div className="relative mb-6 flex h-24 w-24 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-luxury-gold/30"
              />
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="absolute h-20 w-20 rounded-full border border-luxury-gold/70"
              />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuArqkyjtXPNDTLAwJ8O-K_uqDdD5F5cCcrEDFKU7iOhZD2-lWX3tmi5rzObdOUVAN9dMBimKOlH0G2s8q3b2yBWrg8qSl-3iYbjXmyZUl8Z-5KIunh7UBkjloSnq3_OBqaqXblrBtn-840XzaCUh-oeS-RBo7IMc3HSIbb2EZKiP7B04WCnrEPkL1fdmGx58K3rKFro3kXgv6CGcodt3qX6ONK1dR_Ke2Hda-lAnuBTuFFcoqHv1MR3Vgqc4AAQxqHl_Yu1uKJfMylh"
                alt="Phynies Logo Mark"
                className="relative z-10 h-12 w-12 object-contain"
              />
            </div>

            {/* Premium Typography */}
            <motion.h1
              initial={{ letterSpacing: '0.1em', opacity: 0 }}
              animate={{ letterSpacing: '0.3em', opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="font-serif text-2xl font-bold tracking-[0.3em] uppercase text-luxury-gold"
            >
              Phynies Kitchen
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.6, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-2 font-sans text-xs tracking-widest text-[#FFFDF5]/80 uppercase"
            >
              Culinary Excellence Redefined
            </motion.p>
          </motion.div>

          {/* Loader bar */}
          <div className="absolute bottom-16 h-[2px] w-48 overflow-hidden rounded bg-emerald-950/20">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="h-full w-24 bg-gradient-to-r from-transparent via-luxury-gold to-transparent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
