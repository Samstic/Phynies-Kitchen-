import React from 'react';
import { Instagram, Youtube, Play, MapPin, Phone, Mail, Sparkles } from 'lucide-react';

export default function Footer() {
  
  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-luxury-black border-t border-luxury-gold/10 py-16 text-luxury-cream">
      <div className="mx-auto max-w-7xl px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Branch Column 1 */}
        <div className="md:col-span-1 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 bg-luxury-dark rounded-full border border-luxury-gold/30 flex items-center justify-center">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuArqkyjtXPNDTLAwJ8O-K_uqDdD5F5cCcrEDFKU7iOhZD2-lWX3tmi5rzObdOUVAN9dMBimKOlH0G2s8q3b2yBWrg8qSl-3iYbjXmyZUl8Z-5KIunh7UBkjloSnq3_OBqaqXblrBtn-840XzaCUh-oeS-RBo7IMc3HSIbb2EZKiP7B04WCnrEPkL1fdmGx58K3rKFro3kXgv6CGcodt3qX6ONK1dR_Ke2Hda-lAnuBTuFFcoqHv1MR3Vgqc4AAQxqHl_Yu1uKJfMylh"
                alt="Phynies Logo Mini"
                className="h-6 w-6 object-contain animate-spin-slow"
              />
            </div>
            <span className="font-serif text-lg font-bold text-luxury-gold uppercase tracking-wider">
              Phynies Kitchen
            </span>
          </div>

          <p className="text-xs text-luxury-cream/70 font-sans leading-relaxed">
            Cultivating standard fine-dining experiences through deep respect for traditional Nigerian recipes. Taste the legacy today.
          </p>

          {/* Social icons */}
          <div className="flex gap-3 pt-2">
            <a
              href="https://www.instagram.com/seyiwajosephine?igsh=bDF3ZDAzeWMxZzh0"
              target="_blank"
              rel="noreferrer"
              className="h-8 w-8 rounded-full bg-luxury-dark border border-luxury-gold/15 flex items-center justify-center hover:border-luxury-gold text-luxury-cream/80 hover:text-luxury-gold transition-all"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://www.tiktok.com/@PhyniesKitchen"
              target="_blank"
              rel="noreferrer"
              className="h-8 w-8 rounded-full bg-luxury-dark border border-luxury-gold/15 flex items-center justify-center hover:border-luxury-gold text-luxury-cream/80 hover:text-luxury-gold transition-all"
            >
              <Play className="h-4 w-4 rotate-90" />
            </a>
          </div>
        </div>

        {/* Quick links Column 2 */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-[0.2em] text-luxury-gold font-bold">Discover Selections</h4>
          <ul className="space-y-2.5 text-xs text-luxury-cream/75 font-sans">
            <li>
              <a href="#menu" onClick={(e) => handleScrollToSection(e, '#menu')} className="hover:text-luxury-gold transition-colors">
                Soups &amp; Swallows
              </a>
            </li>
            <li>
              <a href="#menu" onClick={(e) => handleScrollToSection(e, '#menu')} className="hover:text-luxury-gold transition-colors">
                Firewood Jollof Rice
              </a>
            </li>
            <li>
              <a href="#menu" onClick={(e) => handleScrollToSection(e, '#menu')} className="hover:text-luxury-gold transition-colors">
                Charcoal Grilled Croaker
              </a>
            </li>
            <li>
              <a href="#menu" onClick={(e) => handleScrollToSection(e, '#menu')} className="hover:text-luxury-gold transition-colors">
                Fiery Asun Medley
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3 Info */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-[0.2em] text-luxury-gold font-bold">Our outposts</h4>
          <ul className="space-y-2.5 text-xs text-luxury-cream/75 font-sans">
            <li>
              <a href="#locations" onClick={(e) => handleScrollToSection(e, '#locations')} className="hover:text-luxury-gold transition-colors">
                First Gate LASU Outlet
              </a>
            </li>
            <li>
              <a href="#locations" onClick={(e) => handleScrollToSection(e, '#locations')} className="hover:text-luxury-gold transition-colors">
                National Theatre Outpost
              </a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => handleScrollToSection(e, '#contact')} className="hover:text-luxury-gold transition-colors">
                VIP Reservation Hall
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4 Contacts details */}
        <div className="space-y-4 font-sans">
          <h4 className="text-xs uppercase tracking-[0.2em] text-luxury-gold font-bold">Inquiries &amp; Events</h4>
          <div className="space-y-3 text-xs text-luxury-cream/75">
            <a href="tel:+2348024496408" className="flex items-center gap-2 hover:text-luxury-gold transition-colors">
              <Phone className="h-3.5 w-3.5 text-luxury-gold shrink-0" /> +234 802 449 6408
            </a>
            <div className="flex items-start gap-2">
              <Mail className="h-3.5 w-3.5 text-luxury-gold shrink-0 mt-0.5" />
              <span>bookings@phynieskitchen.com</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="h-3.5 w-3.5 text-luxury-gold shrink-0 mt-0.5" />
              <span>11/14 Ajara Agamathen, Badagry, Lagos State, Nigeria</span>
            </div>
          </div>
        </div>

      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-12 mt-16 pt-8 border-t border-luxury-gold/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-luxury-cream/40">
        <div>
          <span>© {new Date().getFullYear()} Phynies Kitchen. Culinary Excellence Redefined.</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-luxury-gold transition-colors">Fulfillment Terms</a>
          <a href="#" className="hover:text-luxury-gold transition-colors">Privacy Charter</a>
        </div>
      </div>
    </footer>
  );
}
