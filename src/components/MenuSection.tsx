import { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Search,
  ShoppingBag,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MenuCategory,
  MenuItem,
  formatPrice,
  getAssetUrl,
} from '../data/menuData';

interface MenuSectionProps {
  cart: Record<string, number>;
  onAddItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  totalCartCount: number;
  onOpenOrderDrawer: () => void;
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

function ProductCard({
  item,
  categoryTitle,
  quantity,
  onAdd,
  onRemove,
}: {
  item: MenuItem;
  categoryTitle: string;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="flex w-[280px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-xl border border-neutral-200 bg-white transition-transform duration-150 hover:-translate-y-0.5 sm:w-[308px]">
      <div>
        <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F7F5]">
          {!imgFailed ? (
            <img
              src={getAssetUrl(item.image)}
              alt={`${item.name} — ${categoryTitle}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-200 hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#F7F7F5] p-4 text-center">
              <UtensilsCrossed className="h-6 w-6 text-[#575754]" aria-hidden="true" />
              <span className="mt-2 text-xs font-medium text-[#575754]">{item.name}</span>
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2 text-xs text-[#575754]">
            <span>{categoryTitle}</span>
            {item.pieces ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{item.pieces}</span>
              </>
            ) : null}
          </div>

          <h4 className="mt-1.5 text-base font-semibold leading-snug text-[#141413]">
            {item.name}
          </h4>

          {item.description ? (
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#575754]">
              {item.description}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-neutral-100 px-5 py-4">
        <span className="text-base font-semibold text-[#141413] tabular-nums">
          {formatPrice(item.price)}
        </span>

        {quantity === 0 ? (
          <button
            type="button"
            onClick={onAdd}
            aria-label={`Adicionar ${item.name} à seleção`}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-300 bg-[#F7F7F5] px-3.5 py-2 text-xs font-semibold text-[#141413] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D94E14] hover:bg-[#D94E14] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E14]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Adicionar
          </button>
        ) : (
          <div className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#D94E14]/40 bg-[#F7F7F5] p-1">
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remover uma unidade de ${item.name}`}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#141413] transition-colors hover:bg-neutral-200"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="min-w-[24px] text-center text-xs font-semibold text-[#141413] tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={onAdd}
              aria-label={`Adicionar mais uma unidade de ${item.name}`}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md bg-[#D94E14] text-white transition-colors hover:bg-[#C2410C]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

function CategoryShelf({
  category,
  cart,
  onAddItem,
  onRemoveItem,
}: {
  category: MenuCategory;
  cart: Record<string, number>;
  onAddItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.8, 660);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id={`cat-${category.id}`}
      aria-labelledby={`heading-${category.id}`}
      className="scroll-mt-36"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-3">
            <h3
              id={`heading-${category.id}`}
              className="font-display text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl"
            >
              {category.title}
            </h3>
            <span className="text-xs text-[#575754] tabular-nums">
              {category.items.length} {category.items.length === 1 ? 'opção' : 'opções'}
            </span>
          </div>
          <p className="mt-1 text-sm text-[#575754]">{category.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            aria-label={`Deslizar ${category.title} para a esquerda`}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#141413] transition-colors hover:border-neutral-300 hover:bg-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E14]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            aria-label={`Deslizar ${category.title} para a direita`}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#141413] transition-colors hover:border-neutral-300 hover:bg-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E14]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="hide-scrollbar mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
      >
        {category.items.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            categoryTitle={category.title}
            quantity={cart[item.id] ?? 0}
            onAdd={() => onAddItem(item.id)}
            onRemove={() => onRemoveItem(item.id)}
          />
        ))}
      </div>
    </section>
  );
}

export function MenuSection({
  cart,
  onAddItem,
  onRemoveItem,
  totalCartCount,
  onOpenOrderDrawer,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: MenuSectionProps) {
  const categoryBarRef = useRef<HTMLDivElement>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = MENU_CATEGORIES.filter((cat) =>
    selectedCategory === 'all' ? true : cat.id === selectedCategory
  )
    .map((cat) => {
      if (!normalizedQuery) return cat;
      const matchingItems = cat.items.filter(
        (item) =>
          item.name.toLowerCase().includes(normalizedQuery) ||
          (item.description && item.description.toLowerCase().includes(normalizedQuery)) ||
          cat.title.toLowerCase().includes(normalizedQuery)
      );
      return { ...cat, items: matchingItems };
    })
    .filter((cat) => cat.items.length > 0);

  const scrollCategoryBar = (direction: 'left' | 'right') => {
    const el = categoryBarRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === 'left' ? -240 : 240,
      behavior: 'smooth',
    });
  };

  return (
    <section id="ementa" className="scroll-mt-24 border-b border-neutral-200 bg-[#F7F7F5]/60 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[#B83E0B]">Ementa Completa</p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#141413] [text-wrap:balance] sm:text-4xl">
              Explore por categoria em rolagem horizontal
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#575754] sm:text-base">
              Deslize lateralmente pelas categorias e pratos ou adicione as suas peças preferidas para enviar junto com a reserva pelo WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#575754]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Pesquisar prato ou ingrediente"
                aria-label="Pesquisar prato ou ingrediente na ementa"
                className="min-h-[42px] w-full rounded-lg border border-neutral-300 bg-white py-2 pr-9 pl-10 text-sm text-[#141413] placeholder:text-[#575754] focus:border-[#D94E14] focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpar pesquisa"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer p-1 text-[#575754] hover:text-[#141413]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            {totalCartCount > 0 ? (
              <button
                type="button"
                onClick={onOpenOrderDrawer}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#D94E14] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                Seleção ({totalCartCount})
              </button>
            ) : null}
          </div>
        </div>

        {/* Horizontal scrollable category tabs */}
        <div className="mt-8 flex items-center gap-2 border-y border-neutral-200 py-3">
          <button
            type="button"
            onClick={() => scrollCategoryBar('left')}
            aria-label="Rolar categorias para a esquerda"
            className="hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#575754] transition-colors hover:text-[#141413] sm:flex"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            ref={categoryBarRef}
            role="tablist"
            aria-label="Categorias da ementa"
            className="hide-scrollbar flex flex-1 items-center gap-2 overflow-x-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => onSelectCategory('all')}
              className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                selectedCategory === 'all'
                  ? 'bg-[#D94E14] text-white font-semibold'
                  : 'border border-neutral-200 bg-white text-[#575754] hover:border-neutral-300 hover:text-[#141413]'
              }`}
            >
              Todas as categorias
            </button>

            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category.id)}
                  className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#D94E14] text-white font-semibold'
                      : 'border border-neutral-200 bg-white text-[#575754] hover:border-neutral-300 hover:text-[#141413]'
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollCategoryBar('right')}
            aria-label="Rolar categorias para a direita"
            className="hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#575754] transition-colors hover:text-[#141413] sm:flex"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Category horizontal shelves */}
        {filteredCategories.length > 0 ? (
          <div className="mt-10 space-y-12">
            {filteredCategories.map((category) => (
              <CategoryShelf
                key={category.id}
                category={category}
                cart={cart}
                onAddItem={onAddItem}
                onRemoveItem={onRemoveItem}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-xl border border-neutral-200 bg-white px-6 py-12 text-center">
            <p className="text-base font-medium text-[#141413]">
              Nenhum prato encontrado para &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="mt-1 text-sm text-[#575754]">
              Experimente pesquisar por salmão, trufa, gunkan, poke ou sangria.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onSelectCategory('all');
              }}
              className="mt-4 cursor-pointer rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-[#141413] transition-colors hover:bg-[#F7F7F5]"
            >
              Mostrar ementa completa
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
