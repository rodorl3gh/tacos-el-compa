"use client";

interface Category {
  name: string;
  colorClass: string;
}

const categoryMeta: Record<string, Category> = {
  "Clásicos": { name: "Clásicos", colorClass: "cat-strip-clasicos" },
  "Especialidades": { name: "Especialidades", colorClass: "cat-strip-especialidades" },
  "Extras": { name: "Extras", colorClass: "cat-strip-extras" },
  "Bebidas": { name: "Bebidas", colorClass: "cat-strip-bebidas" },
};

interface Props {
  categories: string[];
  active: string;
  onChange: (cat: string) => void;
}

export default function CategoryTabs({ categories, active, onChange }: Props) {
  if (categories.length <= 1) return null;

  const accentColors = [
    "var(--brand-accent-orange)",
    "var(--brand-accent-purple)",
    "var(--brand-accent-turquoise)",
    "var(--brand-accent-green)",
  ];

  return (
    <div className="flex gap-2 overflow-x-auto py-4 mb-6 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0" id="menu">
      <button
        onClick={() => onChange("")}
        className="px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 uppercase tracking-wider flex-shrink-0"
        style={{
          background: active === "" ? "var(--brand-primary)" : "var(--brand-bg-card)",
          color: active === "" ? "#161616" : "var(--brand-text-secondary)",
          border: active === "" ? "2px solid var(--brand-primary)" : "2px solid var(--brand-border)",
        }}
      >
        Todo
      </button>
      {categories.map((cat, idx) => {
        const isActive = active === cat;
        const accent = accentColors[idx % accentColors.length];
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className="px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 uppercase tracking-wider flex-shrink-0"
            style={{
              background: isActive ? accent : "var(--brand-bg-card)",
              color: isActive ? "white" : "var(--brand-text-secondary)",
              border: isActive ? `2px solid ${accent}` : "2px solid var(--brand-border)",
              boxShadow: isActive ? `0 4px 16px ${accent}40` : "none",
            }}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
