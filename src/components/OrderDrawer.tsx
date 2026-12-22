import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShieldCheck, MapPin, Sparkles, CheckSquare, Plus, Minus, ArrowRight, CornerDownRight } from 'lucide-react';
import { CartItem, MenuItem } from '../types';

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onClearCart: () => void;
}

export default function OrderDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onClearCart
}: OrderDrawerProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    branch: 'First Gate LASU',
    deliveryType: 'pickup' as 'pickup' | 'delivery',
    address: '',
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [completedOrder, setCompletedOrder] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState<string>('');

  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, curr) => acc + curr.menuItem.price * curr.quantity, 0);
  }, [cartItems]);

  const deliveryFee = formData.deliveryType === 'delivery' ? 1500 : 0;
  const total = subtotal + deliveryFee;

  const validateOrderForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Please enter your name.';
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Please enter phone coordinates.';
    } else if (!/^\+?[0-9\s-]{8,20}$/.test(formData.phone)) {
      tempErrors.phone = 'Please verify phone format.';
    }

    if (formData.deliveryType === 'delivery' && !formData.address.trim()) {
      tempErrors.address = 'Please specify a delivery address.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const generateWhatsAppMessage = () => {
    const itemDetails = cartItems
      .map(
        (item) =>
          `• ${item.menuItem.name} (x${item.quantity}) - ₦${(
            item.menuItem.price * item.quantity
          ).toLocaleString()}`
      )
      .join('\n');

    const fulfillmentDetails =
      formData.deliveryType === 'delivery'
        ? `📍 *Delivery Address:* ${formData.address}\n🚚 *Delivery Fee:* ₦${deliveryFee.toLocaleString()}`
        : `🏪 *Pickup Branch:* Phynies Kitchen ${formData.branch}`;

    const instructions = formData.notes.trim()
      ? `\n👨‍🍳 *Chef Instructions:* ${formData.notes}`
      : '';

    const text = `👑 *NEW PHYNIES KITCHEN ORDER* 👑
----------------------------------
👤 *Customer:* ${formData.name}
📞 *Phone Contact:* ${formData.phone}
📦 *Fulfillment:* ${formData.deliveryType === 'delivery' ? 'Lagos Delivery' : 'Store Pickup'}
${fulfillmentDetails}${instructions}

🛒 *Gourmet Selections:*
${itemDetails}

----------------------------------
💰 *TOTAL AMOUNT DUE:* ₦${total.toLocaleString()}
----------------------------------
📱 _Please process payment for immediate fine-dining preparation._`;

    return text;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateOrderForm()) {
      setIsSubmitting(true);
      const text = generateWhatsAppMessage();
      const url = `https://wa.me/2348024496408?text=${encodeURIComponent(text)}`;
      setWhatsAppUrl(url);

      setTimeout(() => {
        setIsSubmitting(false);
        setCompletedOrder(true);
        window.open(url, '_blank');
      }, 1200);
    }
  };

  const handleFinishAndReset = () => {
    onClearCart();
    setCompletedOrder(false);
    setFormData({
      name: '',
      phone: '',
      branch: 'First Gate LASU',
      deliveryType: 'pickup',
      address: '',
      notes: ''
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          
          {/* Glass Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Cart sliding sheet container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="relative z-10 w-full max-w-md h-full bg-luxury-black border-l border-luxury-gold/15 flex flex-col justify-between shadow-2xl overflow-hidden"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-luxury-gold/10 flex items-center justify-between bg-luxury-dark/45">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-luxury-gold animate-ping" />
                <h2 className="font-serif text-lg font-bold text-luxury-cream">Your Luxury Provisions</h2>
              </div>
              
              <button
                onClick={onClose}
                className="h-10 w-10 rounded-full border border-luxury-gold/10 flex items-center justify-center text-luxury-cream hover:text-luxury-gold transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Main scrollable area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {completedOrder ? (
                /* Success View inside Drawer */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 flex flex-col items-center justify-center h-full"
                >
                  <div className="relative mb-4">
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="absolute inset-0 rounded-full bg-green-500/10 filter blur"
                    />
                    <CheckSquare className="relative h-14 w-14 text-green-500" />
                  </div>
                  
                  <span className="text-[10px] uppercase font-mono tracking-widest text-green-500 font-bold mb-1">Order Form Generated</span>
                  <h3 className="font-serif text-lg font-bold text-white mb-2">Almost Done, {formData.name.split(' ')[0]}!</h3>
                  
                  <p className="text-xs text-white/70 max-w-sm mb-6 leading-relaxed">
                    We have compiled your cart coordinates. WhatsApp has been opened to finalize the order and complete payment. If it didn't open, use the buttons below.
                  </p>

                  <div className="w-full space-y-3 mb-6">
                    {/* Primary Dynamic WhatsApp Link */}
                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full rounded-full py-3.5 px-4 text-xs font-bold uppercase tracking-widest text-white bg-green-600 hover:bg-green-700 shadow-xl shadow-green-950/30 text-center flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98]"
                    >
                      💬 Send Order via WhatsApp
                    </a>

                    {/* Secondary Custom wa.link fallback */}
                    <a
                      href="https://wa.link/n5mkja"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full rounded-full py-3 px-4 text-xs font-semibold text-[#FFFDF5]/80 bg-white/5 hover:bg-white/10 border border-white/10 text-center flex items-center justify-center gap-2 cursor-pointer transition-all"
                    >
                      🔗 Alternative Chat Link
                    </a>
                  </div>

                  <div className="w-full bg-[#111111] border border-white/5 rounded-xl p-4 mb-6 text-left space-y-1.5">
                    <span className="text-[9px] font-mono text-luxury-gold uppercase block mb-1">Receipt Overview</span>
                    {cartItems.map(item => (
                      <div key={item.menuItem.id} className="flex justify-between text-xs text-white/70">
                        <span>{item.menuItem.name} (x{item.quantity})</span>
                        <span>₦{(item.menuItem.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                    {formData.deliveryType === 'delivery' && (
                      <div className="flex justify-between text-xs text-white/50">
                        <span>Delivery Fee</span>
                        <span>₦{deliveryFee.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="h-[1px] bg-white/10 my-1.5" />
                    <div className="flex justify-between text-xs font-bold text-luxury-gold">
                      <span>Total Invoice</span>
                      <span>₦{total.toLocaleString()}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleFinishAndReset}
                    className="w-full rounded-full py-3 text-[11px] font-bold uppercase tracking-widest text-white bg-white/10 hover:bg-white/15 cursor-pointer"
                  >
                    Clear &amp; Start New Order
                  </button>
                </motion.div>
              ) : cartItems.length === 0 ? (
                /* Empty state */
                <div className="text-center py-20 flex flex-col items-center justify-center h-full">
                  <Trash2 className="h-12 w-12 text-luxury-cream/20 mb-4" />
                  <p className="text-sm text-luxury-cream/55">Your gourmet provisions cart is empty.</p>
                  <p className="text-xs text-luxury-gold mt-1">Order your charcoal fish or Jollof to see items here.</p>
                  
                  <button
                    onClick={onClose}
                    className="mt-6 px-6 py-2.5 rounded-full border border-luxury-gold text-luxury-gold text-xs font-semibold tracking-wider hover:bg-luxury-gold hover:text-luxury-black transition-colors"
                  >
                    Browse Provisions
                  </button>
                </div>
              ) : (
                /* Items present -> Render lists and Checkout inputs combo */
                <div className="space-y-8">
                  
                  {/* Cart items loop */}
                  <div className="space-y-4">
                    <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block">Selected Items</span>
                    {cartItems.map((item) => (
                      <div
                        key={item.menuItem.id}
                        className="flex items-center gap-4 p-3 rounded-xl border border-luxury-gold/10 bg-luxury-dark/30 hover:border-luxury-gold/25 transition-colors"
                      >
                        <img
                          src={item.menuItem.image}
                          alt={item.menuItem.name}
                          className="h-14 w-14 rounded-lg object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-luxury-cream truncate">{item.menuItem.name}</h4>
                          <span className="text-xs text-luxury-gold font-bold block mt-0.5">
                            ₦{item.menuItem.price.toLocaleString()}
                          </span>
                        </div>

                        {/* Adjust portions */}
                        <div className="flex items-center gap-2.5 bg-luxury-black border border-luxury-gold/15 rounded-full p-1">
                          <button
                            onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity - 1)}
                            className="h-6 w-6 rounded-full flex items-center justify-center text-luxury-cream hover:bg-luxury-gold/10"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-bold text-luxury-gold w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity + 1)}
                            className="h-6 w-6 rounded-full flex items-center justify-center text-luxury-cream hover:bg-luxury-gold/10"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Checkout Form section */}
                  <form onSubmit={handlePlaceOrder} className="space-y-4 pt-4 border-t border-luxury-gold/10">
                    <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block">Fulfillment Coordinates</span>
                    
                    {/* User coordinates inputs */}
                    <div className="flex flex-col gap-1">
                      <input
                        type="text"
                        placeholder="Your Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full bg-luxury-dark/45 border ${
                          errors.name ? 'border-red-500' : 'border-luxury-gold/15'
                        } rounded-xl px-4 py-2.5 text-xs text-luxury-cream placeholder-luxury-cream/30 focus:outline-none focus:border-luxury-gold`}
                      />
                      {errors.name && <span className="text-red-500 text-[10px]">{errors.name}</span>}
                    </div>

                    <div className="flex flex-col gap-1">
                      <input
                        type="tel"
                        placeholder="Phone Number for dispatch contact"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full bg-luxury-dark/45 border ${
                          errors.phone ? 'border-red-500' : 'border-luxury-gold/15'
                        } rounded-xl px-4 py-2.5 text-xs text-luxury-cream placeholder-luxury-cream/30 focus:outline-none focus:border-luxury-gold`}
                      />
                      {errors.phone && <span className="text-red-500 text-[10px]">{errors.phone}</span>}
                    </div>

                    {/* Pickup vs Delivery radio options */}
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, deliveryType: 'pickup' })}
                        className={`py-2 rounded-xl text-xs font-semibold cursor-pointer border flex flex-col items-center justify-center ${
                          formData.deliveryType === 'pickup'
                            ? 'bg-luxury-gold/10 border-luxury-gold text-luxury-gold'
                            : 'bg-transparent border-luxury-gold/10 text-luxury-cream/50 hover:text-luxury-cream'
                        }`}
                      >
                        <span>Store Pickup</span>
                        <span className="text-[9px] font-sans opacity-70 mt-0.5">Free</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, deliveryType: 'delivery' })}
                        className={`py-2 rounded-xl text-xs font-semibold cursor-pointer border flex flex-col items-center justify-center ${
                          formData.deliveryType === 'delivery'
                            ? 'bg-luxury-gold/10 border-luxury-gold text-luxury-gold'
                            : 'bg-transparent border-luxury-gold/10 text-luxury-cream/50 hover:text-luxury-cream'
                        }`}
                      >
                        <span>Lagos Delivery</span>
                        <span className="text-[9px] font-sans opacity-70 mt-0.5">₦1,500 Fee</span>
                      </button>
                    </div>

                    {/* Delivery / Pickup address conditions */}
                    {formData.deliveryType === 'delivery' ? (
                      <div className="flex flex-col gap-1">
                        <textarea
                          placeholder="Your complete home / office delivery address"
                          rows={2}
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className={`w-full bg-luxury-dark/45 border ${
                            errors.address ? 'border-red-500' : 'border-luxury-gold/15'
                          } rounded-xl px-4 py-2.5 text-xs text-luxury-cream placeholder-luxury-cream/30 focus:outline-none focus:border-luxury-gold`}
                        />
                        {errors.address && <span className="text-red-500 text-[10px]">{errors.address}</span>}
                      </div>
                    ) : (
                      <div className="flex flex-col gap-1 text-xs">
                        <label className="text-[10px] uppercase font-bold text-luxury-cream/40">Select Pickup Hub Branch</label>
                        <select
                          value={formData.branch}
                          onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                          className="w-full bg-luxury-dark/45 border border-luxury-gold/15 rounded-xl px-4 py-2.5 text-xs text-luxury-cream focus:outline-none focus:border-luxury-gold"
                        >
                          <option value="First Gate LASU">First Gate LASU Branch</option>
                          <option value="National Theatre">National Theatre Branch</option>
                        </select>
                      </div>
                    )}

                    <input
                      type="text"
                      placeholder="Chef instructions: eg. Mild spice level"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-luxury-dark/45 border border-luxury-gold/15 rounded-xl px-4 py-2.5 text-xs text-luxury-cream placeholder-luxury-cream/30 focus:outline-none focus:border-luxury-gold"
                    />
                  </form>
                </div>
              )}
            </div>

            {/* Total display & submit button at bottom */}
            {!completedOrder && cartItems.length > 0 && (
              <div className="p-6 border-t border-luxury-gold/15 bg-luxury-dark/65 space-y-4">
                <div className="space-y-1 text-xs font-sans text-luxury-cream/70">
                  <div className="flex justify-between">
                    <span>Provisions Subtotal</span>
                    <span>₦{subtotal.toLocaleString()}</span>
                  </div>
                  {formData.deliveryType === 'delivery' && (
                    <div className="flex justify-between">
                      <span>Express Rider Delivery Fee</span>
                      <span>₦{deliveryFee.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="h-[1px] bg-luxury-gold/10 my-2" />
                  <div className="flex justify-between text-base font-bold text-luxury-gold">
                    <span>Grand Total Due</span>
                    <span>₦{total.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                  className="w-full rounded-full py-4 text-xs font-bold uppercase tracking-wider text-white red-button-glow transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    'Registering With Kitchen...'
                  ) : (
                    <>
                      Confirm & Send Order <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[9px] text-[#FFFDF5]/40 tracking-wider uppercase font-mono">
                  <ShieldCheck className="h-3.5 w-3.5 text-luxury-gold" /> Encrypted Direct Processing
                </div>
              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
