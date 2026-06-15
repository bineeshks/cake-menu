"use client";

import { useState } from "react";
import { useCakeContext, Cake } from "@/context/CakeContext";
import { AdminCakeForm } from "@/components/admin/AdminCakeForm";
import { Plus, Edit2, Trash2, TrendingUp, Package, DollarSign } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export default function AdminDashboard() {
  const { cakes, addCake, updateCake, deleteCake, toggleAvailability, isLoading } = useCakeContext();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCake, setEditingCake] = useState<Cake | undefined>(undefined);

  if (isLoading) {
    return <div className="p-8">Loading dashboard...</div>;
  }

  const handleOpenForm = (cake?: Cake) => {
    setEditingCake(cake);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingCake(undefined);
    setIsFormOpen(false);
  };

  const handleSubmit = (data: Omit<Cake, "id"> | Partial<Cake>) => {
    if (editingCake) {
      updateCake(editingCake.id, data as Partial<Cake>);
    } else {
      addCake(data as Omit<Cake, "id">);
    }
  };

  // Stats calculation
  const totalCakes = cakes.length;
  const bestSellersCount = cakes.filter(c => c.isBestSeller).length;
  const outOfStockCount = cakes.filter(c => !c.isAvailable).length;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="font-serif text-3xl text-[var(--color-matte-black)]">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">Manage your premium cake catalog</p>
        </div>
        <button
          onClick={() => handleOpenForm()}
          className="flex items-center space-x-2 bg-[var(--color-chocolate)] text-white px-5 py-2.5 rounded-lg hover:bg-[var(--color-matte-black)] transition-colors shadow-md"
        >
          <Plus className="w-5 h-5" />
          <span>Add New Cake</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-[var(--color-beige)] text-[var(--color-chocolate)] rounded-lg">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Products</p>
            <p className="text-2xl font-bold text-[var(--color-matte-black)]">{totalCakes}</p>
          </div>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Best Sellers</p>
            <p className="text-2xl font-bold text-[var(--color-matte-black)]">{bestSellersCount}</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-red-50 text-red-600 rounded-lg">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Out of Stock</p>
            <p className="text-2xl font-bold text-[var(--color-matte-black)]">{outOfStockCount}</p>
          </div>
        </motion.div>
      </div>

      {/* Product Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-gray-200">
          <h2 className="font-serif text-2xl text-[var(--color-matte-black)]">Product Collection</h2>
          <span className="text-sm font-medium text-gray-500">{totalCakes} Items</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {cakes.map((cake) => (
              <motion.div
                key={cake.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group flex flex-col bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-50">
                  <img
                    src={cake.image}
                    alt={cake.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {cake.isBestSeller && (
                      <span className="bg-[var(--color-gold)] text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded shadow-sm">
                        Best Seller
                      </span>
                    )}
                  </div>
                  {/* Edit/Delete disabled */}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-serif text-xl text-[var(--color-matte-black)] truncate pr-2">
                      {cake.name}
                    </h3>
                    <span className="font-medium text-[var(--color-gold)] shrink-0">
                      ₹{cake.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-4">
                    {cake.category}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-sm text-gray-500">Status</span>
                    <button
                      onClick={() => toggleAvailability(cake.id)}
                      className={clsx(
                        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none",
                        cake.isAvailable ? "bg-green-500" : "bg-gray-200"
                      )}
                    >
                      <span
                        className={clsx(
                          "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                          cake.isAvailable ? "translate-x-6" : "translate-x-1"
                        )}
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {cakes.length === 0 && (
            <div className="col-span-full py-20 text-center bg-white rounded-xl border border-dashed border-gray-200">
              <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-lg text-gray-500 font-serif mb-2">Your collection is empty</p>
              <p className="text-sm text-gray-400 mb-6">Start by adding your first premium cake.</p>
              <button
                onClick={() => handleOpenForm()}
                className="inline-flex items-center space-x-2 bg-[var(--color-beige)] text-[var(--color-chocolate)] px-5 py-2.5 rounded-lg hover:bg-[var(--color-gold-light)] transition-colors font-medium"
              >
                <Plus className="w-4 h-4" />
                <span>Add First Product</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <AdminCakeForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleSubmit}
        initialData={editingCake}
      />
    </div>
  );
}
