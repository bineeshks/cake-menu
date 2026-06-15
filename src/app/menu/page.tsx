"use client";

import { useState, useMemo, useEffect } from "react";
import { useCakeContext, Cake } from "@/context/CakeContext";
import { CakeCard } from "@/components/menu/CakeCard";
import { ProductModal } from "@/components/menu/ProductModal";
import { Search, Sparkles, MessageCircle, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function MenuPage() {
  const { cakes, isLoading } = useCakeContext();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCake, setSelectedCake] = useState<Cake | null>(null);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Top Promos Carousel State
  const [activeSlide, setActiveSlide] = useState(0);

  const promoSlides = [
    {
      id: "1",
      title: "Trivandrum Truffle Dream",
      badge: "Signature Bestseller",
      desc: "Double dark chocolate infused with organic cardamom. 15% Off Today.",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "2",
      title: "Malabar Coconut Vanilla sponge",
      badge: "Local Artisanal Recipe",
      desc: "Freshly grated sweet coconuts layered in buttercream. Freshly Baked.",
      image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "3",
      title: "Kochi Rosewater Red Velvet",
      badge: "Celebration Masterwork",
      desc: "Premium velvet sponge layered in rose syrup and raspberry coulis.",
      image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=1200&q=80",
    }
  ];

  // Auto slide interval
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % promoSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(cakes.map((cake) => cake.category));
    return ["All", ...Array.from(cats)];
  }, [cakes]);

  const filteredCakes = useMemo(() => {
    return cakes.filter((cake) => {
      const matchesSearch = cake.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            cake.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            cake.ingredients.some(ing => ing.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === "All" || cake.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [cakes, searchQuery, selectedCategory]);

  const generalWhatsAppUrl = "https://wa.me/919876543210?text=Hi! I am browsing the beautiful cake menu on your website and would love to ask a couple of questions about ordering some sweet masterpieces!";

  // Stagger children reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--color-cream)] pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Skeleton Header */}
          <div className="h-10 w-48 bg-gray-200 animate-pulse rounded-md mb-4" />
          <div className="h-4 w-72 bg-gray-200 animate-pulse rounded-md mb-12" />
          
          {/* Skeleton category pills */}
          <div className="flex space-x-3 mb-12 overflow-x-hidden">
            {[1, 2, 3, 4].map(n => (
              <div key={n} className="h-10 w-24 bg-gray-200 animate-pulse rounded-full" />
            ))}
          </div>

          {/* Skeleton grids */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
              <div key={n} className="flex flex-col bg-white rounded-lg overflow-hidden border border-gray-100 p-4 space-y-4">
                <div className="aspect-square w-full rounded-md animate-shimmer" />
                <div className="h-4 w-3/4 bg-gray-150 animate-pulse rounded-md" />
                <div className="h-4 w-1/2 bg-gray-100 animate-pulse rounded-md" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-cream)] pb-32">
      
      {/* Spring Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1.5 bg-[var(--color-gold)] origin-left z-[100] shadow-[0_2px_10px_rgba(198,168,124,0.3)]"
        style={{ scaleX }}
      />

      {/* Promos Swipable Carousel (Big Mobile Feel like Flipkart Banner) */}
      <div className="px-4 sm:px-6 lg:px-8 pt-6 max-w-7xl mx-auto">
        <div className="relative w-full h-[220px] sm:h-[300px] md:h-[380px] rounded-2xl overflow-hidden shadow-xl border border-[var(--color-beige)]/70 bg-[var(--color-matte-black)]">
          <AnimatePresence mode="wait">
            {promoSlides.map((slide, idx) => {
              if (idx !== activeSlide) return null;
              return (
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0 w-full h-full"
                >
                  {/* Photo layer */}
                  <img 
                    src={slide.image} 
                    alt={slide.title} 
                    className="w-full h-full object-cover opacity-35"
                  />
                  {/* Shadow overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-matte-black)] via-transparent to-[var(--color-matte-black)]/30" />
                  
                  {/* Visual Copy */}
                  <div className="absolute inset-0 z-10 flex flex-col justify-end p-6 sm:p-10 max-w-xl">
                    <div className="inline-flex items-center space-x-1.5 bg-[var(--color-gold)] text-white text-[8px] sm:text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-sm w-fit mb-2">
                      <Sparkles className="w-2.5 h-2.5 fill-white" />
                      <span>{slide.badge}</span>
                    </div>
                    <h2 className="font-serif text-lg sm:text-3xl md:text-4xl text-[var(--color-gold-light)] leading-tight mb-1.5 sm:mb-2">
                      {slide.title}
                    </h2>
                    <p className="text-gray-300 text-[10px] sm:text-sm font-light tracking-wide line-clamp-2">
                      {slide.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Left Arrow */}
          <button 
            onClick={() => setActiveSlide((prev) => (prev === 0 ? promoSlides.length - 1 : prev - 1))}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/30 hover:bg-black/60 rounded-full text-white backdrop-blur-sm cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          {/* Right Arrow */}
          <button 
            onClick={() => setActiveSlide((prev) => (prev + 1) % promoSlides.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/30 hover:bg-black/60 rounded-full text-white backdrop-blur-sm cursor-pointer transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Pagination Indicators / Dots */}
          <div className="absolute bottom-4 right-6 z-20 flex space-x-1.5">
            {promoSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === activeSlide ? "bg-[var(--color-gold)] w-4" : "bg-white/40 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Luxury Filters & Search Box Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-4 border-b border-[var(--color-beige)]">
          
          {/* Swipable Native Category Navigation Bar */}
          <div className="w-full md:w-auto overflow-x-auto hide-scrollbar snap-x snap-mandatory flex space-x-2 py-1">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className="relative px-5 py-2.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase whitespace-nowrap snap-center transition-colors duration-500 cursor-pointer focus:outline-none"
                >
                  {/* Sliding active indicator background */}
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryCapsule"
                      className="absolute inset-0 bg-[var(--color-chocolate)] rounded-full z-0"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className={`relative z-10 transition-colors duration-300 ${
                    isActive ? "text-white" : "text-gray-500 hover:text-[var(--color-chocolate)]"
                  }`}>
                    {category}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Premium Refined Search Bar */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search flavors, ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-5 py-3.5 bg-white border border-[var(--color-beige)] focus:border-[var(--color-gold)] text-gray-800 rounded-full focus:outline-none focus:ring-4 focus:ring-[var(--color-gold)]/10 transition-all text-xs font-medium tracking-wide shadow-sm"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
          </div>
        </div>

        {/* 2-Column Responsive mobile Grid (Flipkart style high density) */}
        <AnimatePresence mode="wait">
          {filteredCakes.length > 0 ? (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 lg:gap-8"
            >
              {filteredCakes.map((cake, index) => (
                <CakeCard 
                  key={cake.id} 
                  cake={cake} 
                  index={index} 
                  onQuickView={setSelectedCake} 
                />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="py-24 text-center max-w-md mx-auto"
            >
              <div className="w-16 h-16 bg-[var(--color-beige)]/70 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="font-serif text-2xl text-[var(--color-chocolate)] mb-2">No masterworks found</h3>
              <p className="text-gray-500 text-sm font-light mb-6">
                We couldn't locate any cakes matching "{searchQuery}". Try exploring other categories or clearing terms.
              </p>
              <button 
                onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
                className="px-6 py-3 bg-[var(--color-chocolate)] hover:bg-[var(--color-matte-black)] text-white text-xs font-bold uppercase tracking-widest transition-colors duration-300 shadow-md cursor-pointer"
              >
                Reset Curated Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Pulse WhatsApp Global Beacon */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        className="fixed bottom-6 right-6 z-40 group"
      >
        <span className="absolute inset-0 rounded-full bg-green-500/25 animate-ping pointer-events-none scale-110" />
        <a
          href={generalWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl hover:shadow-green-500/40 transition-all duration-300 transform group-hover:scale-105"
          aria-label="Direct Chat with Baker"
        >
          <MessageCircle className="w-7 h-7 fill-white/10 text-white" />
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[var(--color-matte-black)] text-white text-[10px] font-bold uppercase tracking-widest px-3.5 py-2 rounded-none pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-xl border border-gray-800">
            Chat with Master Baker
          </div>
        </a>
      </motion.div>

      {/* Luxurious Immersive Product Preview Bottom Sheet / Modal */}
      <ProductModal 
        cake={selectedCake} 
        isOpen={!!selectedCake} 
        onClose={() => setSelectedCake(null)} 
      />
    </div>
  );
}
