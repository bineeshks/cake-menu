"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Cake {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  isBestSeller: boolean;
  isAvailable: boolean;
  ingredients: string[];
}

interface CakeContextType {
  cakes: Cake[];
  addCake: (cake: Omit<Cake, "id">) => void;
  updateCake: (id: string, cake: Partial<Cake>) => void;
  deleteCake: (id: string) => void;
  toggleAvailability: (id: string) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isLoading: boolean;
}

const mockCakes: Cake[] = [
  {
    id: "1",
    name: "Trivandrum Truffle Dream",
    price: 1250,
    description: "Dense dark chocolate cake infused with subtle hints of Kerala cardamom and vanilla bean.",
    category: "Chocolate",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    isBestSeller: true,
    isAvailable: true,
    ingredients: ["Dark Chocolate (70%)", "Munnar Cardamom", "Heavy Cream", "Vanilla"],
  },
  {
    id: "2",
    name: "Malabar Coconut & Vanilla",
    price: 950,
    description: "Light and airy vanilla sponge layered with freshly grated tender coconut and buttercream.",
    category: "Vanilla",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    isBestSeller: false,
    isAvailable: true,
    ingredients: ["Tender Coconut", "Organic Flour", "Free-range Eggs", "Sweet Cream Butter"],
  },
  {
    id: "3",
    name: "Kochi Rosewater Velvet",
    price: 1450,
    description: "Delicate red velvet infused with natural rosewater and layered with fresh raspberry coulis.",
    category: "Fruit",
    image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    isBestSeller: true,
    isAvailable: true,
    ingredients: ["Fresh Raspberries", "Rosewater Extract", "Cream Cheese", "Beetroot Powder"],
  },
  {
    id: "4",
    name: "Wayanad Caramel Pecan",
    price: 1100,
    description: "Brown butter cake drizzled with homemade salted caramel, Wayanad honey, and topped with candied pecans.",
    category: "Caramel",
    image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    isBestSeller: false,
    isAvailable: false,
    ingredients: ["Sea Salt", "Brown Sugar", "Toasted Pecans", "Wayanad Honey"],
  }
];

const CakeContext = createContext<CakeContextType | undefined>(undefined);

export const CakeProvider = ({ children }: { children: ReactNode }) => {
  const [cakes, setCakes] = useState<Cake[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize from localStorage or fallback to mock data
  useEffect(() => {
    try {
      const storedCakes = localStorage.getItem("kerala_cakes_v2");
      const storedFavorites = localStorage.getItem("kerala_favorites");

      if (storedCakes) {
        setCakes(JSON.parse(storedCakes));
      } else {
        setCakes(mockCakes);
        localStorage.setItem("kerala_cakes_v2", JSON.stringify(mockCakes));
      }

      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.warn("LocalStorage access denied or failed. Using mock data.", error);
      setCakes(mockCakes);
      setFavorites([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save to localStorage whenever cakes change
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem("kerala_cakes_v2", JSON.stringify(cakes));
      } catch (e) {
        console.warn(e);
      }
    }
  }, [cakes, isLoading]);

  // Save favorites to localStorage
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem("kerala_favorites", JSON.stringify(favorites));
      } catch (e) {
        console.warn(e);
      }
    }
  }, [favorites, isLoading]);

  const addCake = (cake: Omit<Cake, "id">) => {
    const newCake = { ...cake, id: Date.now().toString() };
    setCakes((prev) => [...prev, newCake]);
  };

  const updateCake = (id: string, updatedFields: Partial<Cake>) => {
    setCakes((prev) =>
      prev.map((cake) => (cake.id === id ? { ...cake, ...updatedFields } : cake))
    );
  };

  const deleteCake = (id: string) => {
    setCakes((prev) => prev.filter((cake) => cake.id !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id));
  };

  const toggleAvailability = (id: string) => {
    setCakes((prev) =>
      prev.map((cake) =>
        cake.id === id ? { ...cake, isAvailable: !cake.isAvailable } : cake
      )
    );
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  return (
    <CakeContext.Provider
      value={{
        cakes,
        addCake,
        updateCake,
        deleteCake,
        toggleAvailability,
        favorites,
        toggleFavorite,
        isLoading,
      }}
    >
      {children}
    </CakeContext.Provider>
  );
};

export const useCakeContext = () => {
  const context = useContext(CakeContext);
  if (context === undefined) {
    throw new Error("useCakeContext must be used within a CakeProvider");
  }
  return context;
};
