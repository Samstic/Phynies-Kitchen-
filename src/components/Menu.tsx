import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Flame, Plus, Sparkles, Check } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

interface MenuProps {
  onAddItemToCart: (item: MenuItem) => void;
  cartQuantities: Record<string, number>;
}

export default function Menu({ onAddItemToCart, cartQuantities }: MenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'Curated All' },
    { id: 'swallows', name: 'Soups & Swallows' },
    { id: 'rice', name: 'Rice Specials' },
    { id: 'grilled', name: 'Grilled Specials' },
    { id: 'starters', name: 'Starters & Asun' },
    { id: 'drinks', name: 'Elixirs & Mocktails' }
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Handle a fancy brief checkmark feedback upon clicking "Add to Order"
  const handleAddNewItem = (item: MenuItem) => {
    onAddItemToCart(item);
    setJustAddedId(item.id);
    setTimeout(() => {
      setJustAddedId(null);
    }, 1200);
  };

  return (
    <section id="menu" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Dynamic Background Overlays */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-luxury-red/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-luxury-gold/5 rounded-full filter blur-[90px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 mb-4 text-luxury-gold"
          >
            <Sparkles className="h-4 w-4" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold">Phynies Royal Provisions</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luxury-cream mb-6"
          >
            Curated Culinary <span className="gold-gradient-text">Selections</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-luxury-cream/70 font-sans"
          >
            Experience pure flavor equilibrium. Filter by classification or search our signature hand-crafted West African recipes. Made with local fresh resources and pristine kitchen practices.
          </motion.p>
        </div>

        {/* Search Bar & Categories Navigation */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 border-b border-luxury-gold/10 pb-8">
          
          {/* Categories Pills */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-luxury-gold text-luxury-black font-bold shadow-lg shadow-luxury-gold/10'
                    : 'bg-luxury-dark/60 text-luxury-cream/80 hover:text-luxury-gold border border-luxury-gold/10 hover:border-luxury-gold/30'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search Inputs */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-luxury-gold/60" />
            <input
              type="text"
              placeholder="Search dishes, ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-luxury-dark/50 border border-luxury-gold/20 rounded-full py-2.5 pl-11 pr-5 text-sm text-luxury-cream placeholder-luxury-cream/40 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold transition-all"
            />
          </div>
        </div>

        {/* Dynamic Items Mapping */}
        <AnimatePresence mode="popLayout">
          {filteredItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 glass-card rounded-2xl p-8"
            >
              <p className="text-luxury-cream/60">No delicacies found matching your search. Try another category!</p>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredItems.map((item) => {
                const quantityInCart = cartQuantities[item.id] || 0;
                
                return (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group h-full"
                  >
                    {/* Food Photo Frame */}
                    <div className="relative h-64 overflow-hidden bg-luxury-black">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      {/* Gradients to keep text contrast high */}
                      <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-transparent to-transparent" />
                      
                      {/* Tag Ribbon */}
                      {item.tag && (
                        <span className="absolute top-4 left-4 bg-luxury-red text-white text-[10px] uppercase tracking-[0.15em] font-extrabold px-3 py-1 rounded-full shadow-md z-10 flex items-center gap-1">
                          <Sparkles className="h-3 w-3" /> {item.tag}
                        </span>
                      )}

                      {/* Display Spicy Rating */}
                      {typeof item.spiciness === 'number' && item.spiciness > 0 && (
                        <div className="absolute top-4 right-4 bg-luxury-dark/80 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-0.5 z-10 border border-luxury-gold/25">
                          {Array.from({ length: item.spiciness }).map((_, spicyIdx) => (
                            <Flame key={spicyIdx} className="h-3.5 w-3.5 text-luxury-red fill-luxury-red animate-pulse" />
                          ))}
                        </div>
                      )}

                      {/* Currency Overlay */}
                      <div className="absolute bottom-4 left-4">
                        <span className="font-serif text-2xl font-bold text-luxury-gold text-glow">
                          {item.currency}{item.price.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Food Specifications */}
                    <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                      <div>
                        <h3 className="font-serif text-lg font-bold text-luxury-cream group-hover:text-luxury-gold transition-colors duration-300">
                          {item.name}
                        </h3>
                        <p className="font-sans text-xs text-luxury-cream/60 mt-2 leading-relaxed line-clamp-3">
                          {item.description}
                        </p>
                      </div>

                      {/* Add Button & Quantities indicator */}
                      <div className="flex items-center justify-between border-t border-luxury-gold/10 pt-4 mt-auto">
                        <span className="text-[10px] tracking-widest uppercase text-luxury-cream/40 font-mono">
                          Phynies Kitchen
                        </span>

                        <button
                          onClick={() => handleAddNewItem(item)}
                          className={`relative px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase flex items-center gap-1.5 cursor-pointer overflow-hidden transition-all ${
                            quantityInCart > 0
                              ? 'bg-luxury-gold text-luxury-black font-extrabold'
                              : 'bg-luxury-red text-white hover:opacity-90'
                          }`}
                        >
                          <AnimatePresence mode="wait">
                            {justAddedId === item.id ? (
                              <motion.span
                                key="check"
                                initial={{ y: 15, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -15, opacity: 0 }}
                                className="flex items-center gap-1"
                              >
                                <Check className="h-3.5 w-3.5 text-emerald-950" /> Added!
                              </motion.span>
                            ) : (
                              <motion.span
                                key="plus"
                                initial={{ y: -15, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: 15, opacity: 0 }}
                                className="flex items-center gap-1"
                              >
                                <Plus className="h-3.5 w-3.5" /> Ordered {quantityInCart > 0 ? `(${quantityInCart})` : ''}
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
