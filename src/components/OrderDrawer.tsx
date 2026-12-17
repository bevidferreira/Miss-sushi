import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  RESTAURANT_INFO,
  buildWhatsAppUrl,
  formatPrice,
  getAssetUrl,
} from '../data/menuData';

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: Record<string, number>;
  onAddItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onReserveWithItems: () => void;
}

const ALL_ITEMS = MENU_CATEGORIES.flatMap((cat) => cat.items);

export function OrderDrawer({
  isOpen,
  onClose,
  cart,
  onAddItem,
  onRemoveItem,
  onClearCart,
  onReserveWithItems,
}: OrderDrawerProps) {
  if (!isOpen) return null;

  const entries = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = ALL_ITEMS.find((i) => i.id === id);
      return item ? { item, qty } : null;
    })
    .filter((e): e is { item: (typeof ALL_ITEMS)[number]; qty: number } => Boolean(e));

  const total = entries.reduce((sum, e) => sum + e.item.price * e.qty, 0);

  const directOrderMessage = [
    `Olá ${RESTAURANT_INFO.name}! Gostaria de encomendar / pré-selecionar os seguintes pratos:`,
    ...entries.map(
      ({ item, qty }) => `• ${qty}x ${item.name} (${formatPrice(item.price * qty)})`
    ),
    `Total estimado: ${formatPrice(total)}`,
  ].join('\n');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="A sua seleção de pratos"
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-neutral-200 bg-white">
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#141413]">
              A sua seleção
            </h2>
            <p className="text-xs text-[#575754]">
              Envie para encomenda ou anexe à reserva de mesa
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel de seleção"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 text-[#575754] transition-colors hover:bg-[#F7F7F5] hover:text-[#141413]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {entries.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm text-[#575754]">
                Ainda não adicionou pratos à sua seleção.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {entries.map(({ item, qty }) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <img
                      src={getAssetUrl(item.image)}
                      alt={item.name}
                      className="h-12 w-16 shrink-0 rounded-md border border-neutral-200 object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#141413]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#575754] tabular-nums">
                        {formatPrice(item.price)} cada
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-[#F7F7F5] p-1">
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Diminuir ${item.name}`}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded text-[#141413] hover:bg-neutral-200"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="min-w-[20px] text-center text-xs font-semibold text-[#141413] tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddItem(item.id)}
                        aria-label={`Aumentar ${item.name}`}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded bg-[#D94E14] text-white hover:bg-[#C2410C]"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {entries.length > 0 ? (
          <div className="border-t border-neutral-200 bg-[#F7F7F5] px-6 py-5">
            <div className="flex items-center justify-between text-base font-semibold">
              <span className="text-[#575754]">Total estimado</span>
              <span className="text-[#141413] tabular-nums">
                {formatPrice(total)}
              </span>
            </div>

            <div className="mt-5 space-y-2.5">
              <a
                href={buildWhatsAppUrl(directOrderMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#D94E14] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Encomendar via WhatsApp
              </a>

              <button
                type="button"
                onClick={onReserveWithItems}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg border border-neutral-300 bg-white px-5 py-2.5 text-sm font-medium text-[#141413] transition-colors hover:bg-neutral-50"
              >
                Anexar à Reserva de Mesa
              </button>

              <button
                type="button"
                onClick={onClearCart}
                className="flex w-full cursor-pointer items-center justify-center gap-1.5 py-2 text-xs text-[#575754] hover:text-[#141413]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Limpar seleção
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
