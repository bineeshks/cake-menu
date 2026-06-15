"use client";

import { Cake } from "@/context/CakeContext";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Star } from "lucide-react";
import { useCakeContext } from "@/context/CakeContext";
import clsx from "clsx";

interface CakeCardProps {
  cake: Cake;
  onQuickView: (cake: Cake) => void;
  index: number;
}

export function CakeCard({ cake, onQuickView, index }: CakeCardProps) {
  const { toggleFavorite, favorites } = useCakeContext();
  const isFavorite = favorites.includes(cake.id);

  // Flipkart style comparative pricing
  const originalPrice = Math.round(cake.price * 1.15); // Show original price is 15% higher

  const handleCardClick = () => {
    onQuickView(cake);
  };

  const generateWhatsAppLink = (cakeName: string, price: number) => {
    const cleanNumber = "919876543210";
    const text = `Hi Bake Hub! I would like to instantly order your signature *${cakeName}* (₹${price}). Please let me know its availability! Thank you.`;
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        delay: index * 0.03, 
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] 
      }}
      whileHover={{ y: -6, scale: 1.01 }}
      onClick={handleCardClick}
      className={clsx(
        "group relative flex flex-col bg-white overflow-hidden border border-gray-100 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-[var(--color-chocolate)]/5 cursor-pointer rounded-lg",
        !cake.isAvailable && "opacity-85"
      )}
    >
      
      {/* Luxury Ambient Glow backdrop */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-gold)]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />

      {/* Image Showcase Box */}
      <div className="relative aspect-square w-full overflow-hidden bg-[var(--color-beige)] z-10">
        <img
          src={cake.image}
          alt={cake.name}
          className="w-full h-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Shadow overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-30" />
        
        {/* Elite tags */}
        <div className="absolute top-2 left-2 flex flex-col space-y-1.5 pointer-events-none z-20">
          {cake.isBestSeller && (
            <span className="bg-[var(--color-gold)] text-white text-[8px] sm:text-[9px] uppercase font-bold tracking-wider px-2 py-1 rounded-sm shadow-md flex items-center gap-1">
              <Star className="w-2 h-2 fill-white" />
              <span className="hidden sm:inline">Signature Choice</span>
              <span className="sm:hidden">Best</span>
            </span>
          )}
          {!cake.isAvailable && (
            <span className="bg-[var(--color-matte-black)] text-white text-[8px] sm:text-[9px] uppercase font-bold tracking-wider px-2 py-1 rounded-sm shadow-md">
              Resting
            </span>
          )}
        </div>

        {/* Favorite Heart Button with spring bounce */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(cake.id);
          }}
          className="absolute top-2 right-2 z-20 p-1.5 sm:p-2 bg-white/95 backdrop-blur-md rounded-full text-gray-400 hover:text-red-500 hover:bg-white transition-colors duration-300 shadow-md focus:outline-none"
        >
          <motion.div
            animate={isFavorite ? { scale: [1, 1.25, 1] } : {}}
            transition={{ type: "spring", stiffness: 350, damping: 15 }}
          >
            <Heart className={clsx("w-3 h-3 sm:w-3.5 sm:h-3.5", isFavorite ? "fill-red-500 text-red-500" : "text-gray-400")} />
          </motion.div>
        </motion.button>

        {/* Quick View Button on Mobile Card corner */}
        <div className="absolute bottom-2 right-2 z-20 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[8px] text-gray-500 font-bold uppercase tracking-wider border border-gray-150">
          Spec Detail
        </div>
      </div>

      {/* Card Metadata Section (Flipkart Grid style optimized) */}
      <div className="p-3 sm:p-4 flex flex-col flex-grow relative z-10 bg-white">
        
        {/* Title */}
        <h3 className="font-serif text-sm sm:text-base text-[var(--color-matte-black)] group-hover:text-[var(--color-chocolate)] transition-colors duration-300 leading-tight line-clamp-1 mb-1">
          {cake.name}
        </h3>
        
        {/* Original Flipkart style comparative pricing model */}
        <div className="flex items-center gap-1.5 flex-wrap mb-2">
          <span className="font-bold text-xs sm:text-sm text-[var(--color-chocolate)]">
            ₹{cake.price}
          </span>
          <span className="text-[10px] sm:text-xs text-gray-400 line-through font-light">
            ₹{originalPrice}
          </span>
          <span className="text-[9px] sm:text-[10px] text-green-600 font-bold tracking-tight">
            15% OFF
          </span>
        </div>

        {/* Description hidden on mobile to prevent clutter but visible on md */}
        <p className="text-gray-500 text-xs font-light line-clamp-2 mb-3 leading-relaxed hidden md:block">
          {cake.description}
        </p>

        {/* Quick Direct Order Action (Direct Whatsapp click conversion) */}
        <div className="mt-auto pt-2 border-t border-gray-100">
          <a
            href={cake.isAvailable ? generateWhatsAppLink(cake.name, cake.price) : "#"}
            target={cake.isAvailable ? "_blank" : undefined}
            rel={cake.isAvailable ? "noopener noreferrer" : undefined}
            onClick={(e) => e.stopPropagation()}
            className={clsx(
              "w-full py-2.5 rounded-md text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-all duration-300 shadow-sm",
              cake.isAvailable 
                ? "bg-[var(--color-chocolate)] text-white hover:bg-[var(--color-matte-black)]"
                : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
            )}
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white/10" />
            <span>Order Now</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
