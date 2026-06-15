import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedCakes } from "@/components/home/FeaturedCakes";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <FeaturedCakes />
      
      {/* Small filler section for premium feel */}
      <section className="py-24 bg-[var(--color-beige)]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-chocolate)] mb-6 leading-relaxed">
            "Baking is both an art and a science. We blend premium ingredients with meticulous technique to create moments of pure joy."
          </h2>
          <p className="text-[var(--color-gold)] uppercase tracking-widest font-semibold text-sm">
            — The Master Baker
          </p>
        </div>
      </section>
    </div>
  );
}
