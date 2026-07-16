"use client";

import { CartItem } from "@/lib/data";

interface Props {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: number, delta: number) => void;
  total: number;
  phone: string;
}

export default function CartDrawer({ open, onClose, cart, onUpdateQuantity, total, phone }: Props) {
  const buildWhatsAppMessage = () => {
    const lines = cart.map((item) => {
      let line = `• ${item.quantity}x ${item.product.name} — $${item.product.price * item.quantity}`;
      if (item.removedIngredients && item.removedIngredients.length > 0) {
        line += ` (sin: ${item.removedIngredients.join(", ")})`;
      }
      if (item.addedIngredients && item.addedIngredients.length > 0) {
        line += ` (extra: ${item.addedIngredients.join(", ")})`;
      }
      return line;
    });
    return encodeURIComponent(
      `¡Hola! Quiero hacer un pedido:\n\n${lines.join("\n")}\n\nTotal: $${total}\n\nGracias.`
    );
  };

  return (
    <>
      {/* Overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm" onClick={onClose} />
      )}

      <div
        className={`fixed right-0 top-0 bottom-0 w-full max-w-md bg-[var(--brand-bg)] z-50 shadow-2xl flex flex-col border-l border-[var(--brand-border)] transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[var(--brand-border)]">
          <div>
            <h2 className="text-lg font-bold text-[var(--brand-text)] font-['Alfa_Slab_One'] uppercase tracking-wide">
              Tu Pedido
            </h2>
            <p className="text-xs text-[var(--brand-text-muted)]">
              {cart.reduce((s, i) => s + i.quantity, 0)} items
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-[var(--brand-bg-card)] transition-colors">
            <svg className="w-5 h-5 text-[var(--brand-text)]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Empty state */}
        {cart.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[var(--brand-bg-card)] flex items-center justify-center border border-[var(--brand-border)]">
                <svg className="w-10 h-10 text-[var(--brand-text-muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
              </div>
              <p className="text-[var(--brand-text-secondary)] font-medium">Carrito vacío</p>
              <p className="text-xs text-[var(--brand-text-muted)] mt-1">Agrega tus tacos favoritos</p>
            </div>
          </div>
        ) : (
          <>
            {/* Cart items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-[var(--brand-bg-card)] border border-[var(--brand-border)] rounded-xl overflow-hidden"
                >
                  <div className="flex items-center gap-3 p-3">
                    {/* Mini image */}
                    <div className="w-12 h-12 rounded-lg bg-[#222] flex-shrink-0 flex items-center justify-center overflow-hidden border border-[var(--brand-border)]">
                      {item.product.image_path ? (
                        <img
                          src={item.product.image_path}
                          alt={item.product.name}
                          className="w-full h-full object-cover rounded-lg"
                          onError={(e) => {
                            const target = e.currentTarget;
                            target.style.display = "none";
                            target.nextElementSibling?.classList.remove("hidden");
                          }}
                        />
                      ) : null}
                      <span className={`text-xl ${item.product.image_path ? "hidden" : ""}`}>
                        {item.product.category === "Bebidas" ? "🥤" : "🌮"}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[var(--brand-text)] truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-[var(--brand-text-muted)]">
                        ${item.product.price} c/u
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="w-7 h-7 rounded-lg border border-[var(--brand-border)] flex items-center justify-center text-sm text-[var(--brand-text)] hover:bg-[var(--brand-border)] transition-colors"
                      >
                        -
                      </button>
                      <span className="w-7 text-center text-sm font-bold">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="w-7 h-7 rounded-lg border border-[var(--brand-border)] flex items-center justify-center text-sm text-[var(--brand-text)] hover:bg-[var(--brand-border)] transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Subtotal */}
                  <div className="px-3 pb-3 flex justify-end">
                    <span className="text-xs font-bold text-[var(--brand-primary)]">
                      ${item.product.price * item.quantity}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-[var(--brand-border)] space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-[var(--brand-text-secondary)]">Total</span>
                <span className="text-xl font-bold text-[var(--brand-primary)] font-['Alfa_Slab_One']">
                  ${total}
                </span>
              </div>

              <a
                href={`https://wa.me/${phone}?text=${buildWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full py-3.5 text-base flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Ordenar por WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </>
  );
}
