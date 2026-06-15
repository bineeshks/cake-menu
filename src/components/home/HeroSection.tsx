"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export function HeroSection() {
  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  // Luxury slide up with spring-like decay
  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as const, // Ultra smooth premium easeOutExpo
      },
    },
  };

  const handleScrollDown = () => {
    const featuredSection = document.getElementById("featured-signatures");
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-[var(--color-cream)] pt-24 px-4 sm:px-6 lg:px-8">
      
      {/* Cinematic Ambient Glow & Decorative Spheres */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Soft floating champagne gold orb top right */}
        <motion.div
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[-10%] right-[-5%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full bg-[var(--color-gold-light)]/20 blur-[130px]"
        />
        
        {/* Soft floating beige orb bottom left */}
        <motion.div
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 30, -30, 0],
            scale: [1, 0.9, 1.15, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-[-10%] left-[-5%] w-[450px] md:w-[650px] h-[450px] md:h-[650px] rounded-full bg-[#ede4d2]/30 blur-[150px]"
        />

        {/* Ambient Warm Center Spotlight */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(253,251,247,0)_30%,var(--color-cream)_100%)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center space-y-8"
        >
          {/* Elegant Luxury Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-3 bg-white/40 backdrop-blur-md border border-[var(--color-gold)]/20 px-5 py-2 rounded-full shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] animate-pulse" />
            <span className="tracking-[0.25em] text-[var(--color-gold)] font-semibold uppercase text-[10px] sm:text-xs">
              Handcrafted in God's Own Country
            </span>
          </motion.div>
          
          {/* Main Title - Split Screen Typography */}
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-serif text-[var(--color-chocolate)] leading-[1.1] sm:leading-[1.05] tracking-tight"
          >
            Artistry in <br />
            <span className="relative inline-block text-[var(--color-gold)] italic font-light drop-shadow-sm mt-2 sm:mt-0">
              Sweet Bites
              <motion.span 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1, duration: 1.4, ease: "easeInOut" }}
                className="absolute left-0 bottom-1 sm:bottom-3 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-gold)]/60 to-transparent" 
              />
            </span>
          </motion.h1>
          
          {/* Emotional Storytelling Subtitle */}
          <motion.p 
            variants={itemVariants}
            className="max-w-2xl mx-auto text-sm sm:text-base md:text-xl text-gray-600 font-light leading-relaxed px-4"
          >
            Experience the peak of culinary craftsmanship. Our boutique creations pair organic Kerala spices with premium ingredients, shaped to elevate your most exquisite memories.
          </motion.p>
          
          {/* Call to action & Interactive Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center px-4 sm:px-0"
          >
            <Link 
              href="/menu"
              className="group relative inline-flex items-center justify-center px-10 py-4.5 bg-[var(--color-chocolate)] text-white overflow-hidden transition-all duration-500 hover:bg-[var(--color-matte-black)] hover:shadow-2xl hover:shadow-[var(--color-chocolate)]/20 w-full sm:w-auto tracking-wide font-medium text-sm hover-gold-glow"
            >
              {/* Gold light shimmer effect on hover */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite_linear]" />
              <span className="relative z-10 font-semibold uppercase tracking-wider text-xs">Explore Curated Menu</span>
              <ArrowRight className="relative z-10 ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>

            <button 
              onClick={handleScrollDown}
              className="inline-flex items-center justify-center px-8 py-4.5 bg-transparent border border-[var(--color-chocolate)]/20 text-[var(--color-chocolate)] hover:bg-[var(--color-chocolate)]/5 transition-all duration-300 w-full sm:w-auto tracking-wide text-xs uppercase font-semibold cursor-pointer"
            >
              Our Masterpieces
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Interactive Premium Assets (Floating Cakes) */}
      {/* Right Floating Cake - Trivandrum Truffle */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
        animate={{ 
          opacity: 1, 
          scale: 1, 
          rotate: 0,
          y: [0, -18, 0],
          x: [0, 8, 0]
        }}
        transition={{ 
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          x: { duration: 8, repeat: Infinity, ease: "easeInOut" },
          default: { duration: 1.5, ease: "easeOut" }
        }}
        className="absolute hidden xl:block right-[6%] top-[25%] w-[240px] h-[310px] rounded-t-full overflow-hidden shadow-2xl shadow-[var(--color-chocolate)]/10 border-[6px] border-white z-20 group hover-gold-glow transition-all duration-500"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-chocolate)]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 z-10">
          <span className="text-[var(--color-gold)] font-serif text-lg">Truffle Dream</span>
          <span className="text-white/80 text-[10px] uppercase tracking-widest font-semibold">Signature Dark</span>
        </div>
        <img 
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80" 
          alt="Trivandrum Truffle Cake" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm w-8 h-8 rounded-full flex items-center justify-center shadow-md">
          <span className="text-[var(--color-gold)] text-xs font-serif font-bold">₹</span>
        </div>
      </motion.div>

      {/* Left Floating Cake - Rosewater Velvet */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
        animate={{ 
          opacity: 1, 
          scale: 1, 
          rotate: 0,
          y: [0, 20, 0],
          x: [0, -10, 0]
        }}
        transition={{ 
          y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
          x: { duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
          default: { duration: 1.5, ease: "easeOut" }
        }}
        className="absolute hidden xl:block left-[6%] bottom-[18%] w-[210px] h-[280px] rounded-b-full overflow-hidden shadow-2xl shadow-[var(--color-chocolate)]/10 border-[6px] border-white z-20 group hover-gold-glow transition-all duration-500"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-chocolate)]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 z-10">
          <span className="text-[var(--color-gold)] font-serif text-lg">Rosewater Velvet</span>
          <span className="text-white/80 text-[10px] uppercase tracking-widest font-semibold">Delicate Floral</span>
        </div>
        <img 
          src="https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=600&q=80" 
          alt="Rosewater Cake" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm w-8 h-8 rounded-full flex items-center justify-center shadow-md">
          <span className="text-[var(--color-gold)] text-xs font-serif font-bold">✦</span>
        </div>
      </motion.div>

      {/* Floating Golden Dust Particles (Cinematic Details) */}
      <div className="absolute inset-0 pointer-events-none z-10 hidden md:block">
        <motion.div 
          animate={{ y: [-10, 10, -10], x: [-5, 5, -5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[25%] left-[20%] w-2 h-2 rounded-full bg-[var(--color-gold)] opacity-40 blur-[1px]" 
        />
        <motion.div 
          animate={{ y: [10, -10, 10], x: [5, -5, 5] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-[30%] right-[25%] w-3.5 h-3.5 rounded-full bg-[var(--color-gold-light)] opacity-35 blur-[2px]" 
        />
        <motion.div 
          animate={{ y: [-15, 15, -15] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[60%] left-[45%] w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] opacity-50 blur-[0.5px]" 
        />
      </div>

      {/* Elegant Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        onClick={handleScrollDown}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 cursor-pointer z-30 group"
      >
        <span className="text-[var(--color-gold)] text-[10px] uppercase font-bold tracking-[0.2em] group-hover:text-[var(--color-chocolate)] transition-colors duration-300">
          Scroll to Explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-[var(--color-gold)] group-hover:text-[var(--color-chocolate)] transition-colors duration-300"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>

    </section>
  );
}
