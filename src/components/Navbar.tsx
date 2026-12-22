import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, ArrowUpRight, PhoneCall, CalendarDays } from 'lucide-react';

interface NavbarProps {
  onOpenOrder: () => void;
  cartCount: number;
}

export default function Navbar({ onOpenOrder, cartCount }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Cuisine Menu', href: '#menu' },
    { name: 'Our Experience', href: '#experience' },
    { name: 'Our Branches', href: '#locations' },
    { name: 'Reserve / Contact', href: '#contact' }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <nav
        id="luxury-nav"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
          scrolled ? 'glass-header py-4 shadow-xl shadow-black/30' : 'bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
          {/* Logo Brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-3 font-serif hover:opacity-90 active:scale-95 transition-transform"
          >
            <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 items-center justify-center overflow-hidden rounded-full border border-luxury-gold/30 bg-white/5 bg-opacity-70 p-1.5 shadow-lg shadow-black/20">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuArqkyjtXPNDTLAwJ8O-K_uqDdD5F5cCcrEDFKU7iOhZD2-lWX3tmi5rzObdOUVAN9dMBimKOlH0G2s8q3b2yBWrg8qSl-3iYbjXmyZUl8Z-5KIunh7UBkjloSnq3_OBqaqXblrBtn-840XzaCUh-oeS-RBo7IMc3HSIbb2EZKiP7B04WCnrEPkL1fdmGx58K3rKFro3kXgv6CGcodt3qX6ONK1dR_Ke2Hda-lAnuBTuFFcoqHv1MR3Vgqc4AAQxqHl_Yu1uKJfMylh"
                alt="Phynies Kitchen Logo"
                className="h-10 w-10 sm:h-12 sm:w-12 md:h-16 md:w-16 object-contain transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-serif font-black tracking-tight text-luxury-gold uppercase leading-none drop-shadow-md">
                PHYNIES KITCHEN
              </span>
              <span className="text-[8px] sm:text-[10px] uppercase tracking-[0.22em] text-white/90 leading-none mt-1 font-sans font-bold">
                Michelin Standard Nigerian Cuisine
              </span>
            </div>
          </a>

          {/* Nav Links Desktop */}
          <div className="hidden lg:flex items-center gap-8 font-sans">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative text-sm font-medium tracking-wide text-luxury-cream text-opacity-90 transition-colors duration-300 hover:text-luxury-gold"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-luxury-gold transition-all duration-300 hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right Action Items */}
          <div className="flex items-center gap-4">
            {/* Phone Dial Icon for Desktop Utility */}
            <a
              href="tel:+2348024496408"
              className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-luxury-gold/20 bg-luxury-dark/40 text-luxury-gold transition-all hover:border-luxury-gold/60 hover:bg-luxury-gold hover:text-luxury-black"
            >
              <PhoneCall className="h-4 w-4" />
            </a>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenOrder}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-luxury-gold/20 bg-luxury-dark/40 text-luxury-gold transition-all hover:border-luxury-gold hover:bg-luxury-gold hover:text-luxury-black"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-luxury-red text-[11px] font-bold text-white shadow shadow-black">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Sticky Order Button */}
            <button
              onClick={onOpenOrder}
              className="hidden md:flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white red-button-glow transition-all"
            >
              Order Now <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            {/* Mobile Drawer Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-luxury-gold/20 bg-luxury-dark/40 text-luxury-cream transition-all hover:border-luxury-gold"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-0 z-30 glass-nav-mobile pt-24 pb-8 px-6 shadow-2xl lg:hidden border-b border-luxury-gold/25"
          >
            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-serif text-lg font-medium tracking-wider text-luxury-cream hover:text-luxury-gold"
                >
                  {link.name}
                </a>
              ))}

              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-luxury-gold/20 to-transparent my-2" />

              <div className="flex flex-col gap-4">
                <a
                  href="tel:+2348024496408"
                  className="flex items-center justify-center gap-2 rounded-full border border-luxury-gold/40 py-3 text-sm font-semibold text-luxury-gold"
                >
                  <PhoneCall className="h-4 w-4" /> Call Badagry Headquarters
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenOrder();
                  }}
                  className="flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white red-button-glow uppercase tracking-widest"
                >
                  <ShoppingBag className="h-4 w-4" /> Instant Delivery / Pickup
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
