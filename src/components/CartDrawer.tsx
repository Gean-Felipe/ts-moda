import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/format';

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    subtotal,
    totalSavings,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const buildWhatsAppSummaryUrl = () => {
    const lines = items.map(
      (item) =>
        `• ${item.quantity}x ${item.name} (Tam: ${item.size} | Cor: ${item.color.name}) — ${formatCurrency(
          item.unitPrice * item.quantity
        )}`
    );
    const text = `Olá! Gostaria de consultar a disponibilidade das peças selecionadas na TS Moda:\n\n${lines.join(
      '\n'
    )}\n\nSubtotal demonstrativo: ${formatCurrency(subtotal)}`;
    return `https://wa.me/5581994066698?text=${encodeURIComponent(text)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de compras demonstrativa"
    >
      {/* Subtle Backdrop */}
      <div
        className="fixed inset-0 bg-[#62594F]/35 backdrop-blur-[2px] transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Lateral Cart Panel */}
      <aside className="relative w-full max-w-md bg-[#F8F5EF] h-full shadow-2xl flex flex-col justify-between z-10 ts-fade-in">
        {/* Header */}
        <div className="px-5 py-4 bg-white border-b border-[#EAE3D8] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#62594F] stroke-[1.6]" />
            <div>
              <h2 className="font-editorial text-2xl font-medium text-[#62594F] leading-none">
                Sua Sacola
              </h2>
              <p className="text-[11px] text-[#817568] mt-0.5">
                {totalItems} {totalItems === 1 ? 'peça selecionada' : 'peças selecionadas'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-[11px] uppercase tracking-[0.12em] text-[#817568] hover:text-[#62594F] px-2 py-1 border border-transparent hover:border-[#EAE3D8] transition-colors"
              >
                Limpar
              </button>
            )}
            <button
              type="button"
              onClick={closeCart}
              className="p-1.5 text-[#62594F] hover:text-[#463E36] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2A36E]"
              aria-label="Fechar carrinho"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cart Items Body */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#EAE3D8] flex items-center justify-center text-[#817568]">
              <ShoppingBag className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-editorial text-2xl font-medium text-[#62594F]">
                Sua sacola está vazia
              </h3>
              <p className="text-sm text-[#817568] max-w-xs">
                Explore as coleções masculina e feminina para escolher suas peças favoritas.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                to="/masculino"
                onClick={closeCart}
                className="px-5 py-2.5 bg-[#62594F] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#463E36] transition-colors"
              >
                Masculino
              </Link>
              <Link
                to="/feminino"
                onClick={closeCart}
                className="px-5 py-2.5 bg-white text-[#62594F] border border-[#A99B89]/70 text-xs uppercase tracking-[0.16em] font-medium hover:border-[#62594F] transition-colors"
              >
                Feminino
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto divide-y divide-[#EAE3D8] px-5">
            {items.map((item) => (
              <div key={item.key} className="py-4 flex gap-3.5">
                <Link
                  to={`/produto/${item.slug}`}
                  onClick={closeCart}
                  className="w-20 h-26 bg-[#EAE3D8] shrink-0 overflow-hidden border border-[#EAE3D8]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/produto/${item.slug}`}
                        onClick={closeCart}
                        className="font-editorial text-lg font-medium text-[#62594F] hover:text-[#463E36] leading-snug"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="p-1 text-[#A99B89] hover:text-[#62594F] transition-colors shrink-0"
                        aria-label={`Remover ${item.name} do carrinho`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Selected Size and Color */}
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#817568]">
                      <span>
                        Tam: <strong className="font-medium text-[#62594F]">{item.size}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        Cor:
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-[#A99B89]"
                          style={{ backgroundColor: item.color.hex }}
                        />
                        <strong className="font-medium text-[#62594F]">
                          {item.color.name}
                        </strong>
                      </span>
                    </div>
                  </div>

                  {/* Quantity & Item Subtotal */}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center bg-white border border-[#EAE3D8]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        className="p-1.5 text-[#62594F] hover:bg-[#F8F5EF] transition-colors"
                        aria-label="Diminuir quantidade"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold text-[#62594F]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        className="p-1.5 text-[#62594F] hover:bg-[#F8F5EF] transition-colors"
                        aria-label="Aumentar quantidade"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-semibold text-[#62594F]">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </p>
                      {item.originalPrice > item.unitPrice && (
                        <p className="text-[11px] text-[#A99B89] line-through">
                          {formatCurrency(item.originalPrice * item.quantity)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Summary */}
        {items.length > 0 && (
          <div className="p-5 bg-white border-t border-[#EAE3D8] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#817568]">
                <span>Quantidade total</span>
                <span>
                  {totalItems} {totalItems === 1 ? 'item' : 'itens'}
                </span>
              </div>

              {totalSavings > 0 && (
                <div className="flex items-center justify-between text-xs text-[#817568]">
                  <span>Descontos aplicados</span>
                  <span className="text-[#62594F] font-medium">
                    - {formatCurrency(totalSavings)}
                  </span>
                </div>
              )}

              <div className="pt-2 border-t border-[#EAE3D8] flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#62594F]">
                  Subtotal
                </span>
                <span
                  className="font-editorial text-2xl font-semibold text-[#62594F]"
                  data-testid="cart-subtotal"
                >
                  {formatCurrency(subtotal)}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={buildWhatsAppSummaryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#62594F] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#463E36] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D7B982]" />
                Consultar pedido via WhatsApp
              </a>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={closeCart}
                  className="flex-1 py-2.5 px-3 bg-[#F8F5EF] border border-[#EAE3D8] text-[11px] uppercase tracking-[0.14em] font-medium text-[#62594F] hover:border-[#C2A36E] transition-colors"
                >
                  Continuar comprando
                </button>
                <button
                  type="button"
                  onClick={clearCart}
                  className="py-2.5 px-3 bg-white border border-[#EAE3D8] text-[11px] uppercase tracking-[0.14em] text-[#817568] hover:text-[#62594F] hover:border-[#A99B89] transition-colors"
                >
                  Limpar carrinho
                </button>
              </div>
            </div>

            <p className="text-[11px] text-center text-[#A99B89] leading-snug">
              Carrinho demonstrativo local. Nenhum pagamento online é processado nesta vitrine.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
