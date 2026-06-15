"use client";

import { useState } from "react";
import { Cake } from "@/context/CakeContext";
import { X, Upload } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AdminCakeFormProps {
  initialData?: Cake;
  onSubmit: (data: Omit<Cake, "id"> | Partial<Cake>) => void;
  onClose: () => void;
  isOpen: boolean;
}

export function AdminCakeForm({ initialData, onSubmit, onClose, isOpen }: AdminCakeFormProps) {
  const isEditing = !!initialData;
  
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    price: initialData?.price || "",
    description: initialData?.description || "",
    category: initialData?.category || "",
    image: initialData?.image || "",
    isBestSeller: initialData?.isBestSeller || false,
    isAvailable: initialData?.isAvailable ?? true,
    ingredients: initialData?.ingredients?.join(", ") || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedData = {
      ...formData,
      price: Number(formData.price),
      ingredients: formData.ingredients.split(",").map(i => i.trim()).filter(Boolean),
    };
    onSubmit(formattedData);
    onClose();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ x: "100%", opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.5 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col border-l border-gray-200"
          >
            <div className="flex justify-between items-center px-6 py-5 border-b border-gray-100 bg-gray-50/50">
              <h2 className="font-serif text-2xl text-[var(--color-matte-black)]">
                {isEditing ? "Edit Cake" : "New Masterpiece"}
              </h2>
              <button 
                onClick={onClose} 
                className="p-2 bg-white border border-gray-200 rounded-full text-gray-400 hover:text-[var(--color-chocolate)] hover:border-[var(--color-chocolate)] transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 hide-scrollbar">
              <form id="cake-form" onSubmit={handleSubmit} className="space-y-6">
                
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Cake Name</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-gold)] focus:border-transparent outline-none transition-all"
                      placeholder="e.g. Midnight Truffle"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Price (₹)</label>
                      <input
                        required
                        type="number"
                        min="0"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-gold)] focus:border-transparent outline-none transition-all"
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Category</label>
                      <input
                        required
                        type="text"
                        value={formData.category}
                        onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-gold)] focus:border-transparent outline-none transition-all"
                        placeholder="Chocolate"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Ingredients</label>
                    <input
                      type="text"
                      value={formData.ingredients}
                      onChange={(e) => setFormData(prev => ({ ...prev, ingredients: e.target.value }))}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-gold)] focus:border-transparent outline-none transition-all"
                      placeholder="Flour, Sugar (comma separated)"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Description</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-gold)] focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Describe the flavor profile..."
                    />
                  </div>
                </div>

                {/* Image Upload Area */}
                <div className="space-y-1.5 pt-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Product Image</label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-[var(--color-gold)] hover:bg-[var(--color-beige)]/30 transition-all relative group cursor-pointer">
                    <div className="space-y-2 text-center w-full">
                      {formData.image ? (
                        <div className="relative w-full aspect-[4/3] mx-auto overflow-hidden rounded-lg shadow-sm">
                           <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                           <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <Upload className="w-6 h-6 text-white mb-2" />
                              <span className="text-white text-sm font-medium">Replace Image</span>
                           </div>
                        </div>
                      ) : (
                        <div className="py-4">
                          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-[var(--color-gold)]/20 transition-colors">
                            <Upload className="h-6 w-6 text-gray-400 group-hover:text-[var(--color-gold)]" />
                          </div>
                          <p className="text-sm font-medium text-[var(--color-gold)]">Click to upload</p>
                          <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                        </div>
                      )}
                    </div>
                    <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" onChange={handleImageUpload} />
                  </div>
                  <input
                      type="url"
                      value={formData.image.startsWith('http') ? formData.image : ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                      className="w-full mt-3 px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-gold)] outline-none"
                      placeholder="Or paste image URL..."
                    />
                </div>

                <div className="flex flex-col space-y-3 pt-4 border-t border-gray-100">
                  <label className="flex items-center justify-between cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                    <span className="text-sm font-medium text-[var(--color-matte-black)]">Highlight as Best Seller</span>
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={formData.isBestSeller}
                        onChange={(e) => setFormData(prev => ({ ...prev, isBestSeller: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--color-gold)]"></div>
                    </div>
                  </label>

                  <label className="flex items-center justify-between cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                    <span className="text-sm font-medium text-[var(--color-matte-black)]">Available in Stock</span>
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={formData.isAvailable}
                        onChange={(e) => setFormData(prev => ({ ...prev, isAvailable: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                    </div>
                  </label>
                </div>

              </form>
            </div>

            <div className="p-6 border-t border-gray-200 bg-white">
              <button
                type="submit"
                form="cake-form"
                className="w-full py-3.5 bg-[var(--color-chocolate)] text-white font-medium tracking-wide rounded-lg hover:bg-[var(--color-matte-black)] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                {isEditing ? "Save Masterpiece" : "Add to Collection"}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
