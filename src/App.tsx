import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Armchair, ChevronRight, Flame, Quote } from 'lucide-react';

// Modular components
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import GalleryLightbox from './components/GalleryLightbox';
import BranchLocator from './components/BranchLocator';
import ContactUs from './components/ContactUs';
import OrderDrawer from './components/OrderDrawer';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';

// Types and helper data
import { CartItem, MenuItem } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('phynies_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('phynies_cart_v1', JSON.stringify(cartItems));
    } catch (e) {
      console.error('LocalStorage booking write block:', e);
    }
  }, [cartItems]);

  // Calculations
  const totalCartCount = useMemo(() => {
    return cartItems.reduce((acc, curr) => acc + curr.quantity, 0);
  }, [cartItems]);

  const cartQuantities = useMemo(() => {
    const quantities: Record<string, number> = {};
    cartItems.forEach((item) => {
      quantities[item.menuItem.id] = item.quantity;
    });
    return quantities;
  }, [cartItems]);

  // Cart actions callbacks
  const handleAddItemToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const exists = prev.find((c) => c.menuItem.id === item.id);
      if (exists) {
        return prev.map((c) =>
          c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, newQty: number) => {
    setCartItems((prev) => {
      if (newQty <= 0) {
        return prev.filter((c) => c.menuItem.id !== itemId);
      }
      return prev.map((c) =>
        c.menuItem.id === itemId ? { ...c, quantity: newQty } : c
      );
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const scrollToMenuSection = () => {
    const element = document.querySelector('#menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen font-sans bg-luxury-black text-luxury-cream selection:bg-luxury-red selection:text-white overflow-hidden">
      
      {/* 1. Loader screen overlay */}
      <Loader />

      {/* 2. Top blurred Navigation bar */}
      <Navbar onOpenOrder={() => setOrderDrawerOpen(true)} cartCount={totalCartCount} />

      {/* 3. Main cinematic landing banner */}
      <Hero onOpenOrder={() => setOrderDrawerOpen(true)} onExploreMenu={scrollToMenuSection} />

      {/* 4. Heritage Introduction Block */}
      <section className="py-24 bg-[#141414] relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left text column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-luxury-gold">
                <Armchair className="h-4 w-4" />
                <span className="text-xs uppercase tracking-[0.2em] font-bold">The Dining Sanctuary</span>
              </div>
              
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luxury-cream">
                Where Tradition <br />
                Meets <span className="gold-gradient-text">Michelin-Star Standards</span>
              </h2>

              <p className="text-luxury-cream/80 leading-relaxed font-sans text-sm md:text-base">
                Phynies Kitchen is not merely an eatery; it is a cultural monument. Located in Ajara Agamathen, Badagry, our halls are designed to encapsulate the sensory splendor of old Lagos mixed with ultra-modern minimalist architectures. 
              </p>

              <blockquote className="border-l-2 border-luxury-gold pl-4 italic text-xs text-luxury-cream/60 font-serif space-y-2">
                <Quote className="h-5 w-5 text-luxury-gold opacity-50 mb-1" />
                "Every soup we simmer, every swallow we turn, and every fish we char over visual fire is a sacred tribute to the rich culinary histories of Badagry and West Africa."
                <cite className="block font-sans not-italic font-bold text-[10px] uppercase text-luxury-gold tracking-widest mt-2">— Executive Chef, Phynies Kitchen</cite>
              </blockquote>

              <div className="flex gap-8 pt-4">
                <div>
                  <h4 className="font-serif text-2xl font-bold text-luxury-gold">100%</h4>
                  <span className="text-[10px] uppercase tracking-widest text-[#FFFDF5]/40 block mt-1">Fresh Farm Sourcing</span>
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-bold text-luxury-gold">15k+</h4>
                  <span className="text-[10px] uppercase tracking-widest text-[#FFFDF5]/40 block mt-1">Gourmet Fish Served</span>
                </div>
              </div>
            </div>

            {/* Right Photo frame inside Heritage Section */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-luxury-gold/15 glass-card aspect-video group">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC6d4c4zbKkK-3dJNW3h2YkHGGqqXiT1uFEm8rF0URP5qFNbelm33N3HQkr1Ed8QtAmrmA3FKQVeFujva803OlYG8-SbKvN2ORf_aOr-Td3TYHc_GyCfjutTjDnk8Iyb_uQA0gadcBc0-J7H8-kzrC6x8hI0qpM7T0x8D-pjAimA6fprN-nW5dYv4M2WztwKnXNz5W2WBRB1icNk7TX2qkDkiJ_1VfowHhYeZkNhzksizJduGtk8nR7hWGyH_1iPlKOD4ssWlImF80"
                  alt="Modern Minimalist West African Dining Room"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] text-luxury-gold font-mono uppercase tracking-widest block mb-1">Modern Ambiance</span>
                  <p className="text-sm font-serif text-luxury-cream">Signature dining hall interior at Badagry, Lagos</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Filterable Dynamic Menu selections */}
      <Menu onAddItemToCart={handleAddItemToCart} cartQuantities={cartQuantities} />

      {/* 6. High-contrast Promotional banner */}
      <section className="relative py-20 bg-luxury-black border-y border-luxury-gold/5 overflow-hidden">
        {/* Blurred background Egusi Image */}
        <div className="absolute inset-0 z-0 opacity-20 filter blur-xl scale-110">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhe1SJP8FqVHW8fpmcTWAR4W8zNsw2_YWix8ih2ARkQiPN7rTaXG3V-p4HiZp46NtCq6jndesm4O09SdjwMAIY7tSGwIeH4k-ZQHx7dseDXxOB5jcTTmebjfvU1uAEecEZDqt1m9U4exWjDmuUoZP7WnpEDrePfWwHUTsm6lcJXzVG2nwG7A4QgPa0M9kXJFlBPw0kRA3BhXfpuG8YcNM3gvNYDK86uPN10DsI5uw5T6JHq8paEfKny31rQedvG4eGykDLHHKS5Jge"
            alt="Faux blur back"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Solid Container over blur */}
        <div className="mx-auto max-w-5xl px-6 relative z-10 glass-card rounded-3xl p-8 md:p-12 border border-luxury-gold/20 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 text-xs text-luxury-gold font-bold uppercase tracking-widest bg-luxury-gold/5 px-3 py-1 rounded-full border border-luxury-gold/20">
              <Sparkles className="h-3.5 w-3.5" /> Featured Platter Of the Week
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-luxury-cream">
              Phynies Royal Egusi &amp; Fluffy Pounded Yam
            </h3>
            <p className="text-xs md:text-sm text-luxury-cream/80 font-sans leading-relaxed">
              Drawn from premium local melon seeds ground on rock-stone, slow-simmered with seasoned Atlantic crayfish, smoked codfish, organic spinach greens, and thick luxury cuts of beef. Best experienced piping hot with smooth pounded yam.
            </p>
          </div>
          
          <div className="shrink-0 flex flex-col items-center gap-2">
            <span className="text-2xl font-serif text-luxury-gold font-bold tracking-wide">₦9,500 Only</span>
            <button
              onClick={() => {
                const item = {
                  id: 'egusi-pounded-yam',
                  name: 'Phynies Royal Egusi & Pounded Yam',
                  price: 9500,
                  currency: '₦',
                  category: 'swallows' as const,
                  description: 'A decadent combination of premium melon seeds, rich spinach (Efo), crayfish, smoked title fish, and assorted luxury cuts of beef. Served with smooth, velvety pounded yam.',
                  image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhe1SJP8FqVHW8fpmcTWAR4W8zNsw2_YWix8ih2ARkQiPN7rTaXG3V-p4HiZp46NtCq6jndesm4O09SdjwMAIY7tSGwIeH4k-ZQHx7dseDXxOB5jcTTmebjfvU1uAEecEZDqt1m9U4exWjDmuUoZP7WnpEDrePfWwHUTsm6lcJXzVG2nwG7A4QgPa0M9kXJFlBPw0kRA3BhXfpuG8YcNM3gvNYDK86uPN10DsI5uw5T6JHq8paEfKny31rQedvG4eGykDLHHKS5Jge',
                };
                handleAddItemToCart(item);
                setOrderDrawerOpen(true);
              }}
              className="px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase text-white red-button-glow cursor-pointer transition-all"
            >
              Order Instant Pack
            </button>
          </div>
        </div>
      </section>

      {/* 7. Gallery Grid and Lightbox Overlay */}
      <GalleryLightbox />

      {/* 8. Interactive Branch Locators */}
      <BranchLocator />

      {/* 9. Booking Form / Contact block with success animation */}
      <ContactUs />

      {/* 10. Floating Actions buttons triggers */}
      <FloatingActions onOpenOrder={() => setOrderDrawerOpen(true)} />

      {/* 11. Interactive side-drawer shopping checkout cart */}
      <OrderDrawer
        isOpen={orderDrawerOpen}
        onClose={() => setOrderDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
      />

      {/* 12. Elegant Footer block */}
      <Footer />

    </div>
  );
}
