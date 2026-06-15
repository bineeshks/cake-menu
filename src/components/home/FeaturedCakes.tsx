"use client";

import { motion } from "framer-motion";
import { useCakeContext } from "@/context/CakeContext";
import Link from "next/link";
import { ArrowRight, Star, MessageCircle, Sparkles } from "lucide-react";

export function FeaturedCakes() {
  const { cakes, isLoading } = useCakeContext();
  
  // Get signature/bestselling cakes
  const featured = cakes.filter(cake => cake.isBestSeller).slice(0, 3);

  const generateWhatsAppLink = (cakeName: string, price: number) => {
    const cleanNumber = "919876543210"; // standard format
    const text = `Hi Bake Hub! I would like to order your exquisite signature masterpiece, *${cakeName}* (₹${price}). Please let me know if you can craft this for me! Thank you.`;
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
  };

  if (isLoading) {
    return (
      <div className="py-24 bg-white text-center flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-[var(--color-beige)] border-t-[var(--color-gold)] rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500 font-serif italic text-sm">Assembling masterpieces...</p>
      </div>
    );
  }

  return (
    <section id="featured-signatures" className="py-28 bg-white relative overflow-hidden">
      
      {/* Background elegant accents */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[var(--color-gold)] blur-[100px]" />
        <div className="absolute bottom-[30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[var(--color-chocolate)] blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="flex items-center space-x-2 text-[var(--color-gold)] mb-3">
              <Sparkles className="w-4 h-4" />
              <span className="font-semibold tracking-[0.25em] uppercase text-xs">
                The Signature Collection
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[var(--color-matte-black)] leading-[1.15]">
              Handcrafted <br />
              <span className="italic text-[var(--color-gold)] font-light">Dessert Masterpieces</span>
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="shrink-0"
          >
            <Link 
              href="/menu" 
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-[var(--color-gold)] hover:bg-[var(--color-chocolate)] text-white text-xs font-bold uppercase tracking-widest transition-all duration-500 hover:shadow-2xl hover-gold-glow border border-[var(--color-gold)]"
            >
              <span>View Full Menu</span> 
              <ArrowRight className="ml-2.5 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>

        {/* Alternating Showcase Rows */}
        <div className="space-y-36">
          {featured.map((cake, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={cake.id}
                className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 relative"
              >
                {/* Large Cinematic Image with overlay tag */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`w-full lg:w-3/5 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] xl:aspect-[16/10] relative overflow-hidden bg-[var(--color-beige)] shadow-2xl border border-gray-100 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <img 
                    src={cake.image} 
                    alt={cake.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out hover:scale-105"
                  />
                  {/* Subtle top shadow */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent opacity-60" />
                  
                  {/* Premium bestseller floating badge */}
                  <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md px-4 py-2 border border-[var(--color-gold)]/30 rounded-none flex items-center shadow-md">
                    <Star className="w-3.5 h-3.5 text-[var(--color-gold)] fill-[var(--color-gold)] mr-2 animate-pulse" />
                    <span className="text-[10px] tracking-widest font-bold uppercase text-[var(--color-matte-black)]">
                      Signature Bestseller
                    </span>
                  </div>
                </motion.div>

                {/* Layered Overlapping Glassmorphic Text Card */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.15 }}
                  className={`w-full lg:w-2/5 p-8 sm:p-12 bg-white/95 backdrop-blur-lg border border-[var(--color-beige)] shadow-2xl z-20 flex flex-col justify-center relative
                    ${isEven 
                      ? 'lg:order-2 lg:-ml-20 xl:-ml-28' 
                      : 'lg:order-1 lg:-mr-20 xl:-mr-28'
                    }
                  `}
                >
                  {/* Visual Category Sub-tag */}
                  <div className="flex items-center space-x-2 text-[var(--color-gold)] uppercase tracking-[0.2em] font-semibold text-[10px] sm:text-xs mb-3">
                    <span>{cake.category}</span>
                    <span>•</span>
                    <span className="italic text-gray-500 font-normal normal-case tracking-normal text-xs">Crafted fresh today</span>
                  </div>

                  {/* Elegant Title */}
                  <h3 className="font-serif text-3xl sm:text-4xl text-[var(--color-chocolate)] leading-tight mb-3">
                    {cake.name}
                  </h3>

                  {/* Elegant Price tag */}
                  <div className="text-xl sm:text-2xl font-serif text-[var(--color-gold)] font-medium mb-6">
                    ₹{cake.price}
                  </div>

                  {/* Emotional Description */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-8 font-light">
                    {cake.description}
                  </p>

                  {/* Curated Ingredients Pills */}
                  {cake.ingredients && cake.ingredients.length > 0 && (
                    <div className="mb-8">
                      <h4 className="text-[10px] tracking-wider uppercase font-bold text-gray-400 mb-3">
                        Signature Flavor Accents
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {cake.ingredients.map((ingredient, i) => (
                          <span 
                            key={i} 
                            className="bg-[var(--color-beige)]/65 border border-[var(--color-gold)]/10 text-gray-700 text-xs px-3 py-1.5 rounded-none font-medium"
                          >
                            {ingredient}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 2-Click WhatsApp order CTA */}
                  <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
                    <a
                      href={generateWhatsAppLink(cake.name, cake.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-6 py-4 bg-[var(--color-chocolate)] hover:bg-[var(--color-matte-black)] text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:shadow-xl hover-gold-glow flex-1"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      <span>WhatsApp Order</span>
                    </a>
                    
                    <Link
                      href="/menu"
                      className="inline-flex items-center justify-center px-6 py-4 bg-transparent border border-gray-200 hover:border-[var(--color-chocolate)] text-[var(--color-chocolate)] hover:bg-gray-50 text-xs font-bold uppercase tracking-widest transition-all duration-300 flex-1"
                    >
                      <span>Detail Spec</span>
                    </Link>
                  </div>

                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
