"use client";

import { Cake } from "@/context/CakeContext";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, AlertCircle, MessageCircle, ChefHat, Sparkles } from "lucide-react";
import { useEffect } from "react";
import clsx from "clsx";

interface ProductModalProps {
  cake: Cake | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ cake, isOpen, onClose }: ProductModalProps) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!cake) return null;

  const generateWhatsAppLink = (cakeName: string, price: number) => {
    const cleanNumber = "919876543210";
    const text = `Hi Bake Hub! I would like to order your exquisite signature masterpiece, *${cakeName}* (₹${price}). Please let me know the availability and pickup/delivery options! Thank you.`;
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
          
          {/* Deeply blurred backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Adaptive bottom sheet / central modal */}
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="relative z-50 w-full md:max-w-4xl max-h-[85vh] md:max-h-[90vh] overflow-y-auto bg-[var(--color-cream)] rounded-t-3xl md:rounded-xl shadow-2xl border-t md:border border-[var(--color-beige)]/45 focus:outline-none"
          >
            
            {/* Frosted Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-30 p-2.5 bg-white/70 backdrop-blur-md rounded-full text-gray-500 hover:text-black border border-gray-200 transition-colors shadow-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col md:flex-row">
              
              {/* Product Frame Showcase Section */}
              <div className="w-full md:w-1/2 relative bg-[var(--color-beige)]">
                <div className="aspect-square md:aspect-auto md:h-full relative overflow-hidden">
                  <img
                    src={cake.image}
                    alt={cake.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] hover:scale-105"
                  />
                  {/* Backdrop shadow gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15 z-10" />

                  {/* Elegant Floating Gold Price Tag (Bobbing animation) */}
                  <motion.div 
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-6 left-6 bg-[var(--color-gold)] text-white font-serif px-6 py-2.5 shadow-xl text-lg z-20 border border-white/20 flex items-center space-x-1"
                  >
                    <span className="text-xs font-serif font-light mr-0.5">₹</span>
                    <span>{cake.price}</span>
                  </motion.div>
                </div>
              </div>

              {/* Specifications & Ordering Details Section */}
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between bg-[var(--color-cream)]">
                <div>
                  
                  {/* Luxury sub-header */}
                  <div className="flex items-center space-x-2 text-[var(--color-gold)] uppercase tracking-[0.2em] font-semibold text-[10px] sm:text-xs mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{cake.category} Selection</span>
                  </div>
                  
                  <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-chocolate)] mb-4">
                    {cake.name}
                  </h2>
                  
                  {/* Availability indicator & best seller tags */}
                  <div className="flex items-center space-x-2.5 mb-8">
                    {cake.isAvailable ? (
                      <span className="flex items-center text-[10px] uppercase font-bold tracking-wider text-green-700 bg-green-50 border border-green-100 px-3.5 py-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" /> Freshly Available
                      </span>
                    ) : (
                      <span className="flex items-center text-[10px] uppercase font-bold tracking-wider text-red-700 bg-red-50 border border-red-100 px-3.5 py-1.5">
                        <AlertCircle className="w-3.5 h-3.5 mr-1.5" /> Resting Batch
                      </span>
                    )}
                    {cake.isBestSeller && (
                      <span className="text-[10px] uppercase font-bold tracking-wider text-white bg-[var(--color-gold)] px-3.5 py-1.5">
                        Signature Masterpiece
                      </span>
                    )}
                  </div>

                  {/* Culinary description */}
                  <div className="text-gray-600 text-sm font-light mb-8 leading-relaxed">
                    <p>{cake.description}</p>
                    
                    {/* Ingredients detail box */}
                    {cake.ingredients && cake.ingredients.length > 0 && (
                      <div className="mt-8">
                        <h4 className="font-serif text-base text-[var(--color-chocolate)] mb-3.5 flex items-center gap-2">
                          <ChefHat className="w-4 h-4 text-[var(--color-gold)]" />
                          <span>Curated Accents</span>
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {cake.ingredients.map((ingredient, idx) => (
                            <span 
                              key={idx} 
                              className="bg-white border border-[var(--color-beige)] text-gray-700 text-xs px-3.5 py-2 rounded-none font-medium"
                            >
                              {ingredient}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Instant WhatsApp Order Trigger CTA (The 2nd click) */}
                <div className="mt-6 pt-6 border-t border-black">
                  <a
                    href={cake.isAvailable ? generateWhatsAppLink(cake.name, cake.price) : "#"}
                    target={cake.isAvailable ? "_blank" : undefined}
                    rel={cake.isAvailable ? "noopener noreferrer" : undefined}
                    className={clsx(
                      "w-full py-4.5 rounded-none font-bold uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center space-x-2 hover-gold-glow",
                      cake.isAvailable 
                        ? "bg-[var(--color-chocolate)] text-white hover:bg-[var(--color-matte-black)] hover:shadow-xl cursor-pointer"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
                    )}
                  >
                    <MessageCircle className="w-4 h-4 fill-white/10" />
                    <span>{cake.isAvailable ? "Secure Order via WhatsApp" : "Unavailable Today"}</span>
                  </a>
                  <p className="text-[10px] text-gray-400 font-light text-center mt-3 tracking-wide">
                    {cake.isAvailable 
                      ? "Secures this masterpiece in 2 clicks. No login, no complicated checkouts." 
                      : "We are baking this again soon. Explore other signature masterpieces!"}
                  </p>
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
