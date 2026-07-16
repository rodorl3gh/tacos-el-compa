"use client";

import { useState, useEffect, useCallback } from "react";
import { products, todosIncluyen, taquizas, businessInfo, Product, CartItem } from "@/lib/data";
import Header from "@/components/menu/Header";
import HeroSection from "@/components/menu/HeroSection";
import CategoryTabs from "@/components/menu/CategoryTabs";
import ProductGrid from "@/components/menu/ProductGrid";
import CartDrawer from "@/components/menu/CartDrawer";

export default function MenuPage() {
  const [categories, setCategories] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [search, setSearch] = useState("");
  const [animItem, setAnimItem] = useState<number | null>(null);

  useEffect(() => {
    const cats = Array.from(new Set(products.map((p) => p.category)));
    setCategories(cats);
  }, []);

  const filtered = activeCategory
    ? products.filter((p) => p.category === activeCategory)
    : products;

  const searched = search
    ? filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase())
      )
    : filtered;

  const addToCart = (product: Product) => {
    setAnimItem(product.id);
    setTimeout(() => setAnimItem(null), 600);
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setShowCart(true);
  };

  const updateQuantity = (productId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const total = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);

  const accompanimentsIcons: Record<string, string> = {
    "Papa frita": "🥔",
    "Cebolla cocida": "🧅",
    "Nopal": "🌵",
    "Cebolla fresca": "🧅",
    "Cilantro": "🌿",
    "Chiles Toreados": "🌶️",
    "Pico de Gallo": "🍅",
    "Ensalada de Habanero": "🔥",
    "Salsa Roja": "🥫",
    "Salsa Verde": "🫑",
    "Limones": "🍋",
  };

  return (
    <div className="min-h-screen bg-wood flex flex-col">
      <Header
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
        onCartClick={() => setShowCart(true)}
        search={search}
        onSearchChange={setSearch}
        cartHighlight={showCart}
      />

      <HeroSection />

      <main className={`flex-1 transition-all duration-300 ${showCart ? "md:mr-[28rem]" : "mr-0"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
          {/* Category tabs */}
          <CategoryTabs
            categories={categories}
            active={activeCategory}
            onChange={setActiveCategory}
          />

          {/* Product grid */}
          <ProductGrid
            products={searched}
            onAddToCart={addToCart}
            animItem={animItem}
          />

          {/* All tacos include section */}
          <section className="mt-16 mb-12">
            <div className="text-center mb-8">
              <span className="text-xs text-[var(--brand-accent-red)] uppercase tracking-[0.3em] font-bold">
                Hechos a Mano
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--brand-text)] mt-2 font-['Alfa_Slab_One'] uppercase tracking-wide">
                Todos los Tacos{" "}
                <span className="text-[var(--brand-primary)]">Incluyen</span>
              </h2>
              <div className="w-16 h-1 bg-[var(--brand-primary)] mx-auto mt-3 rounded-full" />
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 sm:gap-3">
              {todosIncluyen.map((item, i) => (
                <div
                  key={item}
                  className="bg-[var(--brand-bg-card)] border border-[var(--brand-border)] rounded-xl p-3 sm:p-4 text-center hover:border-[var(--brand-primary)]/30 transition-all duration-300 hover:-translate-y-1 animate-fade-up"
                  style={{ animationDelay: `${i * 0.04}s`, opacity: 0 }}
                >
                  <span className="text-2xl sm:text-3xl block mb-2">
                    {accompanimentsIcons[item] || "✨"}
                  </span>
                  <p className="text-[10px] sm:text-xs text-[var(--brand-text-secondary)] leading-tight font-medium">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Taquiza section */}
          <section className="mb-12">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--brand-bg-card)] to-[#222] border border-[var(--brand-border)] p-6 sm:p-8">
              {/* Decorative */}
              <div className="absolute top-0 right-0 w-40 h-40 opacity-5">
                <svg viewBox="0 0 200 200" fill="var(--brand-primary)">
                  <ellipse cx="100" cy="90" rx="85" ry="30" />
                  <path d="M15 90 C30 20, 170 20, 185 90 C170 85, 140 60, 100 50 C60 60, 30 85, 15 90Z" />
                </svg>
              </div>

              <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-[var(--brand-accent-orange)] uppercase tracking-[0.3em] font-bold">
                    Servicio Especial
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-[var(--brand-text)] mt-2 font-['Alfa_Slab_One'] uppercase tracking-wide">
                    {taquizas.title}
                  </h2>
                  <p className="text-sm text-[var(--brand-text-secondary)] mt-2 max-w-md">
                    {taquizas.description}
                  </p>
                </div>

                <a
                  href={`https://wa.me/${taquizas.phone}?text=${encodeURIComponent("¡Hola! Quiero información sobre taquizas para eventos.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 btn-primary flex items-center gap-2 whitespace-nowrap"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884z" />
                  </svg>
                  Cotizar Taquiza
                </a>
              </div>
            </div>
          </section>

          {/* Personalización section */}
          <section className="mb-12">
            <div className="text-center mb-6">
              <span className="text-xs text-[var(--brand-accent-purple)] uppercase tracking-[0.3em] font-bold">
                A Tu Gusto
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--brand-text)] mt-2 font-['Alfa_Slab_One'] uppercase tracking-wide">
                Ordena y prepara a{" "}
                <span className="text-[var(--brand-primary)]">tu gusto</span>
              </h2>
              <p className="text-sm text-[var(--brand-text-secondary)] mt-2 max-w-lg mx-auto">
                Puedes agregar o quitar ingredientes según tus preferencias. Al hacer tu pedido por WhatsApp, indícanos cómo prefieres tus tacos.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {["Sin cebolla", "Sin cilantro", "Con doble queso", "Sin picante", "Extra salsa", "Bien doraditos", "Con piña", "Con aguacate"].map((opcion) => (
                <span
                  key={opcion}
                  className="px-4 py-2 rounded-full text-xs font-semibold bg-[var(--brand-bg-card)] border border-[var(--brand-border)] text-[var(--brand-text-secondary)] hover:border-[var(--brand-primary)]/30 transition-colors"
                >
                  {opcion}
                </span>
              ))}
            </div>
          </section>

          {/* Footer / Contact info */}
          <footer className="border-t border-[var(--brand-border)] pt-8 pb-4">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-[var(--brand-primary)]/10 overflow-hidden mx-auto mb-3 shadow-lg border border-[var(--brand-primary)]/20">
                <img
                  src={businessInfo.logoPath}
                  alt={businessInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-bold text-[var(--brand-text)] font-['Alfa_Slab_One'] uppercase tracking-wide">
                {businessInfo.name}
              </h3>
              <p className="text-xs text-[var(--brand-text-muted)] mt-1">{businessInfo.slogan}</p>
              <p className="text-sm text-[var(--brand-text-secondary)] mt-3">{businessInfo.address}</p>
              <a
                href={`tel:${businessInfo.phone}`}
                className="inline-flex items-center gap-1.5 text-[var(--brand-primary)] text-sm font-semibold mt-2 hover:underline"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {businessInfo.phone}
              </a>

              <p className="text-xs text-[var(--brand-text-muted)] mt-6">
                ¡Gracias por tu preferencia!
              </p>
            </div>
          </footer>
        </div>
      </main>

      {/* Floating cart button (mobile) */}
      {cart.length > 0 && !showCart && (
        <button
          onClick={() => setShowCart(true)}
          className="fixed bottom-6 right-6 z-30 md:hidden w-14 h-14 rounded-2xl bg-[var(--brand-primary)] text-[#161616] shadow-xl shadow-[var(--brand-primary)]/30 flex items-center justify-center animate-bounce-slow"
        >
          <div className="relative">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[var(--brand-accent-red)] text-white text-[10px] font-bold flex items-center justify-center">
              {cart.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>
        </button>
      )}

      <CartDrawer
        open={showCart}
        onClose={() => setShowCart(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        total={total}
        phone={businessInfo.phone}
      />
    </div>
  );
}
