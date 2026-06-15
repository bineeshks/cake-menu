"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useCakeContext } from "@/context/CakeContext";

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { favorites } = useCakeContext();

  const links = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "Admin", href: "/admin" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[var(--color-cream)]/80 backdrop-blur-md border-b border-[var(--color-beige)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center">
            <span className="font-serif text-2xl font-bold tracking-wider text-[var(--color-chocolate)]">
              Bake Hub
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-sm font-medium tracking-wide text-gray-600 hover:text-[var(--color-chocolate)] transition-colors"
              >
                {link.name}
                {pathname === link.href && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[var(--color-gold)]"
                    initial={false}
                  />
                )}
              </Link>
            ))}
            
            <Link href="/menu" className="relative p-2 text-gray-600 hover:text-[var(--color-chocolate)] transition-colors">
              <ShoppingBag className="w-5 h-5" />
              {favorites.length > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white bg-[var(--color-gold)] rounded-full">
                  {favorites.length}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 hover:text-[var(--color-chocolate)] transition-colors p-2"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[var(--color-cream)] border-b border-[var(--color-beige)] overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-3 rounded-md text-base font-medium ${
                    pathname === link.href
                      ? "bg-[var(--color-beige)] text-[var(--color-chocolate)]"
                      : "text-gray-600 hover:bg-[var(--color-beige)]/50 hover:text-[var(--color-chocolate)]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center px-3 py-3 text-gray-600">
                <ShoppingBag className="w-5 h-5 mr-2" />
                <span className="font-medium">Favorites ({favorites.length})</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
