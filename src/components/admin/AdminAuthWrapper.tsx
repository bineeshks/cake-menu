"use client";

import { useState, useEffect } from "react";
import { Lock } from "lucide-react";
import { motion } from "framer-motion";

export function AdminAuthWrapper({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    // Check if previously authenticated in this session
    const isAuth = sessionStorage.getItem("lumiere_admin_auth") === "true";
    setIsAuthenticated(isAuth);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple client-side hardcoded password for demonstration
    // Password is: admin123
    if (password === "admin123") {
      sessionStorage.setItem("lumiere_admin_auth", "true");
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
      setPassword("");
    }
  };

  if (isAuthenticated === null) {
    return null; // Don't render anything while checking auth state to avoid flash
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-cream)] fixed inset-0 z-[100]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 md:p-12 rounded-xl shadow-2xl max-w-md w-full mx-4 border border-[var(--color-beige)]"
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-[var(--color-beige)] rounded-full flex items-center justify-center">
              <Lock className="w-8 h-8 text-[var(--color-chocolate)]" />
            </div>
          </div>
          
          <div className="text-center mb-8">
            <h1 className="font-serif text-3xl text-[var(--color-matte-black)] mb-2">Admin Access</h1>
            <p className="text-gray-500 text-sm">Please enter the administrative password to continue.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                placeholder="Enter password..."
                className={`w-full px-4 py-3 rounded-lg border ${
                  error ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-[var(--color-gold)]"
                } focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
              />
              {error && <p className="text-red-500 text-sm mt-2 font-medium">Incorrect password.</p>}
              <p className="text-xs text-gray-400 mt-2">Hint: The password is <code className="bg-gray-100 px-1 py-0.5 rounded">admin123</code></p>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[var(--color-chocolate)] text-white rounded-lg font-medium hover:bg-[var(--color-matte-black)] transition-colors shadow-md"
            >
              Secure Login
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return <>{children}</>;
}
