import Link from "next/link";
import { Camera, MessageCircle, Globe, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[var(--color-matte-black)] text-[var(--color-cream)] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif text-3xl font-bold tracking-wider text-[var(--color-gold)]">
                Bake Hub
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Inspired by God's Own Country. Artisanal cakes and premium desserts handcrafted with Kerala's finest spices and passion.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[var(--color-gold)] transition-colors">
                <Camera className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[var(--color-gold)] transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[var(--color-gold)] transition-colors">
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl mb-6 text-white">Explore</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-gray-400 hover:text-[var(--color-gold)] transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-gray-400 hover:text-[var(--color-gold)] transition-colors text-sm">
                  Our Menu
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-xl mb-6 text-white">Visit Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-[var(--color-gold)] mr-3 shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  MG Road, Fort Kochi,<br />
                  Kerala, India 682001
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-[var(--color-gold)] mr-3 shrink-0" />
                <span className="text-gray-400 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-[var(--color-gold)] mr-3 shrink-0" />
                <span className="text-gray-400 text-sm">hello@bakehub.in</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-xl mb-6 text-white">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="bg-gray-800 text-white px-4 py-3 rounded-none focus:outline-none focus:ring-1 focus:ring-[var(--color-gold)] text-sm"
              />
              <button
                type="button"
                className="bg-[var(--color-gold)] text-[var(--color-matte-black)] px-4 py-3 font-medium uppercase tracking-wider text-sm hover:bg-[var(--color-gold-light)] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex justify-center text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Bake Hub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
