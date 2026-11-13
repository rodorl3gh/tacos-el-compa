import Hero3D from "./Hero3D";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[var(--brand-bg)] border-b border-[var(--brand-border)]">
      <Hero3D />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(90deg,var(--brand-bg)_0%,rgba(22,22,22,0.92)_34%,rgba(22,22,22,0.45)_58%,transparent_82%)]" />
      {/* Decorative Mexican elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top-right decorative */}
        <svg className="absolute -top-8 -right-8 w-48 h-48 text-[var(--brand-accent-red)]/8 animate-float" viewBox="0 0 200 200" fill="currentColor">
          <path d="M100 20 C120 40, 180 60, 180 100 C180 140, 140 180, 100 180 C60 180, 20 140, 20 100 C20 60, 80 0, 100 20Z" opacity="0.4" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="10 6" opacity="0.6" />
          <circle cx="100" cy="100" r="20" fill="currentColor" opacity="0.5" />
        </svg>

        {/* Bottom-left lime */}
        <svg className="absolute -bottom-6 -left-6 w-32 h-32 text-[var(--brand-accent-lime)]/10 animate-float" viewBox="0 0 200 200" style={{ animationDelay: "1.5s" }} fill="currentColor">
          <ellipse cx="100" cy="100" rx="70" ry="85" opacity="0.5" />
          <circle cx="100" cy="70" r="8" opacity="0.7" />
          <line x1="100" y1="60" x2="100" y2="50" stroke="currentColor" strokeWidth="3" opacity="0.6" />
          <line x1="85" y1="70" x2="75" y2="65" stroke="currentColor" strokeWidth="3" opacity="0.6" />
          <line x1="115" y1="70" x2="125" y2="65" stroke="currentColor" strokeWidth="3" opacity="0.6" />
        </svg>

        {/* Right chile */}
        <svg className="absolute top-1/3 -right-4 w-24 h-24 text-[var(--brand-accent-red)]/10 animate-float" viewBox="0 0 200 200" style={{ animationDelay: "2.5s" }} fill="currentColor">
          <path d="M100 30 C130 30, 160 60, 170 100 C180 150, 140 180, 100 180 C60 180, 50 140, 60 100 C65 80, 80 30, 100 30Z" opacity="0.6" />
          <path d="M100 30 C95 20, 90 5, 85 0" stroke="currentColor" strokeWidth="6" fill="none" opacity="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 relative z-10">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-[var(--brand-accent-red)]/15 text-[var(--brand-accent-red)] text-xs font-bold mb-4 uppercase tracking-wider">
            Taquería Tradicional
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--brand-text)] leading-tight mb-4 font-['Alfa_Slab_One'] uppercase tracking-wide">
            Nuestros Tradicionales{" "}
            <span className="text-[var(--brand-primary)]">Tacos con Papas</span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--brand-text-secondary)] leading-relaxed max-w-xl">
            Auténticos tacos mexicanos con ingredientes frescos y ese sazón casero que nos distingue. 
            Acompañados de papa frita, nopal, cebolla, cilantro y nuestras salsas de la casa.
          </p>
          <div className="flex items-center gap-4 mt-6">
            <a href="#menu" className="btn-primary inline-flex items-center gap-2">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              Ver Menú
            </a>
            <span className="text-sm text-[var(--brand-text-muted)] hidden sm:inline">
              Calle Ledezma, Las Palmas, Huichapan, Hgo.
            </span>
          </div>
        </div>
      </div>

      {/* Bottom color strips */}
      <div className="flex h-1.5">
        <div className="flex-1 bg-[var(--brand-accent-orange)]" />
        <div className="flex-1 bg-[var(--brand-primary)]" />
        <div className="flex-1 bg-[var(--brand-accent-red)]" />
        <div className="flex-1 bg-[var(--brand-accent-green)]" />
        <div className="flex-1 bg-[var(--brand-accent-turquoise)]" />
        <div className="flex-1 bg-[var(--brand-accent-purple)]" />
      </div>
    </section>
  );
}
