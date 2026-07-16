"use client";

import { Product } from "@/lib/data";

interface Props {
  product: Product;
  onAddToCart: (p: Product) => void;
  index: number;
  animItem?: number | null;
}

const categoryAccents: Record<string, string> = {
  "Clásicos": "var(--brand-accent-orange)",
  "Especialidades": "var(--brand-accent-purple)",
  "Extras": "var(--brand-accent-turquoise)",
  "Bebidas": "var(--brand-accent-green)",
};

const tacoEmojis: Record<string, string> = {
  "Bistec": "🥩",
  "Longaniza": "🌭",
  "Campechano": "🥓",
  "Enchilada": "🌶️",
  "Alambre": "🧀",
  "Chuleta": "🍖",
  "Chorizo Español": "🔥",
  "Huichapense": "🏠",
  "Colombiano": "🇨🇴",
  "El Güero": "👨",
  "Toluqueño": "🌮",
  "Volcán": "🌋",
  "Con Queso Extra": "🧀",
  "Agua de Sabor 1L": "🍹",
  "Agua de Sabor 1.5L": "🍹",
  "Jarritos 600ml": "🍾",
  "Jugos Boing 500ml": "🧃",
  "Coca-Cola de Vidrio": "🥤",
};

export default function ProductCard({ product, onAddToCart, index, animItem }: Props) {
  const delay = Math.min(index % 5, 4);
  const isAdding = animItem === product.id;
  const accent = categoryAccents[product.category] || "var(--brand-primary)";
  const emoji = tacoEmojis[product.name] || "🌮";

  return (
    <div
      className={`menu-card animate-fade-up stagger-${delay + 1} ${
        isAdding ? "ring-2 ring-[var(--brand-primary)] scale-[1.03]" : ""
      } transition-all duration-300`}
    >
      {/* Image area */}
      <div className="aspect-[4/3] sm:aspect-square bg-[var(--brand-bg)] relative overflow-hidden rounded-t-xl">
        {product.image_path ? (
          <img
            src={product.image_path}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            onError={(e) => {
              const target = e.currentTarget;
              target.style.display = "none";
              target.nextElementSibling?.classList.remove("hidden");
            }}
          />
        ) : null}
        <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-[#222] relative ${product.image_path ? "hidden" : ""}`}>
          <svg className="w-16 h-16 sm:w-20 sm:h-20 text-[var(--brand-primary)]/15" viewBox="0 0 200 200" fill="currentColor">
            <ellipse cx="100" cy="90" rx="85" ry="30" opacity="0.6" />
            <path d="M15 90 C30 20, 170 20, 185 90 C170 85, 140 60, 100 50 C60 60, 30 85, 15 90Z" opacity="0.8" />
            <circle cx="60" cy="55" r="8" opacity="0.5" fill="var(--brand-accent-red)" />
            <circle cx="140" cy="60" r="6" opacity="0.5" fill="var(--brand-accent-green)" />
            <circle cx="100" cy="65" r="10" opacity="0.5" fill="var(--brand-accent-orange)" />
            <ellipse cx="100" cy="120" rx="85" ry="20" opacity="0.4" />
          </svg>
          <span className="absolute text-3xl sm:text-4xl opacity-20">{emoji}</span>
        </div>

        {/* Category badge */}
        {product.category && (
          <span
            className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider shadow-lg"
            style={{
              background: accent,
              color: "white",
            }}
          >
            {product.category}
          </span>
        )}

        {/* Adding animation overlay */}
        {isAdding && (
          <div className="absolute inset-0 bg-[var(--brand-primary)]/20 flex items-center justify-center animate-scale-in backdrop-blur-sm">
            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg"
              style={{ background: accent }}
            >
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-3 sm:p-4">
        <div className="flex items-start justify-between gap-1.5 mb-0.5 sm:mb-1">
          <h3 className="text-sm sm:text-base font-bold text-[var(--brand-text)] leading-snug line-clamp-2">
            {product.name}
          </h3>
          <span className="text-sm sm:text-base font-bold text-[var(--brand-primary)] whitespace-nowrap">
            ${product.price}
          </span>
        </div>

        {product.description && (
          <p className="text-[11px] sm:text-xs text-[var(--brand-text-secondary)] leading-relaxed mb-2 sm:mb-3 line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Ingredients tags */}
        {product.ingredients && product.ingredients.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {product.ingredients.map((ing, i) => (
              <span
                key={i}
                className="text-[9px] px-2 py-0.5 rounded-full border"
                style={{
                  background: `${accent}15`,
                  borderColor: `${accent}30`,
                  color: "var(--brand-text-secondary)",
                }}
              >
                {ing}
              </span>
            ))}
          </div>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="w-full py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-1.5"
          style={{
            background: `${accent}20`,
            color: accent,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = accent;
            e.currentTarget.style.color = "white";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = `${accent}20`;
            e.currentTarget.style.color = accent;
          }}
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Agregar
        </button>
      </div>
    </div>
  );
}
