import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Play, CheckCircle2, AlertCircle, CalendarDays, Users, Clock } from 'lucide-react';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '2',
    branch: 'First Gate LASU',
    date: '',
    time: '18:00',
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Please provide your full name.';
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Please provide a contact phone number.';
    } else if (!/^\+?[0-9\s-]{8,20}$/.test(formData.phone)) {
      tempErrors.phone = 'Please provide a valid phone number format.';
    }
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.date) tempErrors.date = 'Please choose a reservation date.';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      // Simulate highly elegant premium server submission
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
      }, 1500);
    }
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      guests: '2',
      branch: 'First Gate LASU',
      date: '',
      time: '18:00',
      notes: ''
    });
    setIsSuccess(false);
  };

  const socialLinks = [
    {
      name: 'Instagram: Seyiwa Josephine',
      url: 'https://www.instagram.com/seyiwajosephine?igsh=bDF3ZDAzeWMxZzh0',
      icon: <Instagram className="h-4 w-4 text-pink-500" />,
      tag: '@seyiwajosephine'
    },
    {
      name: 'TikTok: Phynies Kitchen',
      url: 'https://www.tiktok.com/@PhyniesKitchen', // Simulating premium social pointer
      icon: <Play className="h-4 w-4 text-emerald-400 rotate-90 fill-emerald-400" />,
      tag: 'Phynies Kitchen'
    }
  ];

  return (
    <section id="contact" className="py-24 bg-[#141414] relative overflow-hidden">
      {/* Background Glares */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-luxury-red/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[300px] h-[300px] bg-luxury-gold/5 rounded-full filter blur-[90px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Socials & Location Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <span className="inline-flex items-center gap-2 text-luxury-gold text-xs uppercase tracking-[0.2em] font-bold mb-3">
                <CalendarDays className="h-4 w-4" /> VIP Booking Enclave
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-cream">
                Secure Your <span className="gold-gradient-text">Reservation</span>
              </h2>
              <p className="text-luxury-cream/70 font-sans mt-4 leading-relaxed">
                To guarantee your seating inside our main hall, reserve online or call our booking officer directly. For large corporate events or premium catering commissions, please send us notes.
              </p>
            </div>

            {/* Address and Contacts details */}
            <div className="mt-10 flex flex-col gap-6 font-sans">
              <a
                href="tel:+2348024496408"
                className="flex items-start gap-4 p-4 rounded-xl border border-luxury-gold/15 bg-luxury-dark/40 hover:border-luxury-gold transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-luxury-gold/10 text-luxury-gold">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs tracking-widest uppercase text-luxury-cream/40 font-bold">VIP Booking Hotline (Click to Dial)</h4>
                  <p className="text-lg font-bold text-luxury-gold mt-1">+234 802 449 6408</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-xl border border-luxury-gold/15 bg-luxury-dark/40">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-luxury-gold/10 text-luxury-gold">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs tracking-widest uppercase text-luxury-cream/40 font-bold">Badagry Headquarters</h4>
                  <p className="text-sm font-semibold text-luxury-cream mt-1">11/14 Ajara Agamathen, Badagry, Lagos State, Nigeria</p>
                </div>
              </div>
            </div>

            {/* Social Integrations clickable lists */}
            <div className="mt-10 pt-8 border-t border-luxury-gold/10">
              <h4 className="text-xs uppercase tracking-widest text-[#FFFDF5]/50 font-bold mb-4">Connect With Our Channels</h4>
              <div className="flex flex-col sm:flex-row gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-between p-3 rounded-lg border border-luxury-gold/10 bg-luxury-dark/25 hover:border-luxury-gold/50 cursor-pointer text-xs font-semibold text-luxury-cream"
                  >
                    <span className="flex items-center gap-2">
                      {social.icon} {social.tag}
                    </span>
                    <span className="text-[10px] text-luxury-gold uppercase tracking-widest font-bold">Social</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interaction Table Booking Input Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl glass-card p-8 md:p-10 border border-luxury-gold/20 shadow-2xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                
                {/* Success Animation view */}
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    className="text-center py-12 flex flex-col items-center justify-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 15 }}
                    >
                      <CheckCircle2 className="h-20 w-20 text-luxury-gold mb-6 stroke-[1.5]" />
                    </motion.div>
                    <h3 className="font-serif text-2xl font-bold text-luxury-cream mb-3">
                      VIP Reservation Secured!
                    </h3>
                    <p className="text-sm text-luxury-cream/80 max-w-md mx-auto leading-relaxed">
                      Dear <span className="text-luxury-gold font-bold">{formData.name}</span>, your table for <span className="text-luxury-gold font-semibold">{formData.guests} guests</span> at <span className="text-luxury-gold font-semibold">{formData.branch}</span> has been provisionally booked for <span className="text-luxury-gold font-semibold">{formData.date}</span> at <span className="text-luxury-gold font-semibold">{formData.time}</span>. 
                    </p>
                    <p className="text-xs text-luxury-cream/50 mt-4 max-w-sm">
                      Our customer coordinator will phone you immediately on {formData.phone} to finalize fine-dining options.
                    </p>
                    
                    <button
                      onClick={handleResetForm}
                      className="mt-8 px-6 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase bg-luxury-gold text-luxury-black border-none hover:bg-yellow-400 cursor-pointer"
                    >
                      Book Another Table
                    </button>
                  </motion.div>
                ) : (
                  
                  /* Regular Fields Forms */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-6"
                    noValidate
                  >
                    <div className="relative text-center border-b border-luxury-gold/10 pb-4 mb-4">
                      <h3 className="font-serif text-xl font-bold text-luxury-cream">Table Request Form</h3>
                      <p className="text-xs text-luxury-cream/55 font-sans">No payment required for booking confirmation</p>
                    </div>

                    {/* Inputs Row 1: Name & Phone */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] uppercase tracking-widest text-[#FFFDF5]/60 font-medium">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Lord Seye Agara"
                          className={`w-full bg-luxury-dark/40 border ${
                            errors.name ? 'border-red-500' : 'border-luxury-gold/25'
                          } rounded-xl px-4 py-3 text-sm text-luxury-cream placeholder-luxury-cream/30 focus:outline-none focus:border-luxury-gold transition-colors`}
                        />
                        {errors.name && (
                          <span className="text-red-500 text-xs flex items-center gap-1 mt-1 font-sans">
                            <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] uppercase tracking-widest text-[#FFFDF5]/60 font-medium">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+234 802 449 6408"
                          className={`w-full bg-luxury-dark/40 border ${
                            errors.phone ? 'border-red-500' : 'border-luxury-gold/25'
                          } rounded-xl px-4 py-3 text-sm text-luxury-cream placeholder-luxury-cream/30 focus:outline-none focus:border-luxury-gold transition-colors`}
                        />
                        {errors.phone && (
                          <span className="text-red-500 text-xs flex items-center gap-1 mt-1 font-sans">
                            <AlertCircle className="h-3.5 w-3.5" /> {errors.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Row 2: Guests count & Target branch */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] uppercase tracking-widest text-[#FFFDF5]/60 font-medium flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-luxury-gold" /> Number of Guests
                        </label>
                        <select
                          value={formData.guests}
                          onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                          className="w-full bg-luxury-dark/40 border border-luxury-gold/25 rounded-xl px-4 py-3 text-sm text-luxury-cream focus:outline-none focus:border-luxury-gold transition-colors"
                        >
                          <option value="1">1 VIP Seat</option>
                          <option value="2">2 Guests (Enclave Dinner)</option>
                          <option value="4">4 Guests (Royal Feast)</option>
                          <option value="6">6 Guests (Heritage Club Room)</option>
                          <option value="12">12+ Guests (Executive Conference)</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] uppercase tracking-widest text-[#FFFDF5]/60 font-medium flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-luxury-gold" /> Preferred Branch
                        </label>
                        <select
                          value={formData.branch}
                          onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                          className="w-full bg-luxury-dark/40 border border-luxury-gold/25 rounded-xl px-4 py-3 text-sm text-luxury-cream focus:outline-none focus:border-luxury-gold transition-colors"
                        >
                          <option value="First Gate LASU">First Gate LASU Branch</option>
                          <option value="National Theatre">National Theatre Branch</option>
                        </select>
                      </div>
                    </div>

                    {/* Row 3: Date & Preferred Hour */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] uppercase tracking-widest text-[#FFFDF5]/60 font-medium flex items-center gap-1">
                          <CalendarDays className="h-3.5 w-3.5 text-luxury-gold" /> Preferred Date *
                        </label>
                        <input
                          type="date"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className={`w-full bg-luxury-dark/40 border ${
                            errors.date ? 'border-red-500' : 'border-luxury-gold/25'
                          } rounded-xl px-4 py-3 text-sm text-luxury-cream focus:outline-none focus:border-luxury-gold transition-colors`}
                        />
                        {errors.date && (
                          <span className="text-red-500 text-xs flex items-center gap-1 mt-1 font-sans">
                            <AlertCircle className="h-3.5 w-3.5" /> {errors.date}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] uppercase tracking-widest text-[#FFFDF5]/60 font-medium flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-luxury-gold" /> Preferred Time
                        </label>
                        <input
                          type="time"
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          className="w-full bg-luxury-dark/40 border border-luxury-gold/25 rounded-xl px-4 py-3 text-sm text-luxury-cream focus:outline-none focus:border-luxury-gold transition-colors animate-none"
                        />
                      </div>
                    </div>

                    {/* Textarea Notes */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] uppercase tracking-widest text-[#FFFDF5]/60 font-medium">Special Requests / Occasions (Optional)</label>
                      <textarea
                        rows={3}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Celebrating table anniversary / requesting mild spicy rating on our fish chops..."
                        className="w-full bg-luxury-dark/40 border border-luxury-gold/25 rounded-xl px-4 py-3 text-sm text-luxury-cream placeholder-luxury-cream/30 focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>

                    {/* Action Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="mt-4 w-full rounded-full py-4 text-xs font-bold tracking-widest uppercase text-white red-button-glow transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? 'Requesting Royal Provisions...' : 'Submit table reservation'}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
