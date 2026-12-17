import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  RESTAURANT_INFO,
  buildWhatsAppUrl,
} from '../data/menuData';

interface NavbarProps {
  onReserveClick: () => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigateCategory: (categoryId: string) => void;
}

export function Navbar({
  onReserveClick,
  onNavigateSection,
  onNavigateCategory,
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSectionLink = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setIsMenuOpen(false);
    requestAnimationFrame(() => {
      onNavigateSection(sectionId);
    });
  };

  const handleCategoryLink = (categoryId: string) => {
    setIsMenuOpen(false);
    onNavigateCategory(categoryId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
      <div
        id="sticky-topbar-row"
        className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <a
          href="#topo"
          onClick={(e) => handleSectionLink(e, 'topo')}
          className="font-display text-2xl font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94E14]"
        >
          Miss Sushi
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 text-sm font-medium text-[#575754] md:flex"
        >
          <a
            href="#ementa"
            onClick={(e) => handleSectionLink(e, 'ementa')}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94E14]"
          >
            Ementa
          </a>
          <a
            href="#sobre"
            onClick={(e) => handleSectionLink(e, 'sobre')}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94E14]"
          >
            Sobre
          </a>
          <a
            href="#localizacao"
            onClick={(e) => handleSectionLink(e, 'localizacao')}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94E14]"
          >
            Localização
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setIsMenuOpen(false);
              requestAnimationFrame(() => onReserveClick());
            }}
            className="min-h-[40px] cursor-pointer rounded-lg bg-[#D94E14] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
          >
            Reservar Mesa
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="menu-navegacao-rapida"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#141413] transition-colors duration-150 hover:border-neutral-300 hover:bg-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E14]"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <div
          id="menu-navegacao-rapida"
          className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-neutral-200 bg-white shadow-lg"
        >
          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="text-xs font-medium text-[#B83E0B]">Secções</p>
                <ul className="mt-3 space-y-1">
                  {[
                    { id: 'topo', label: 'Início' },
                    { id: 'ementa', label: 'Ementa Completa' },
                    { id: 'sobre', label: 'Sobre o Restaurante' },
                    { id: 'reservar', label: 'Reservar Mesa' },
                    { id: 'localizacao', label: 'Localização & Contacto' },
                  ].map((link) => (
                    <li key={link.id}>
                      <button
                        type="button"
                        onClick={(e) => handleSectionLink(e, link.id)}
                        className="w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm font-medium text-[#141413] transition-colors hover:bg-[#F7F7F5]"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-5">
                <p className="text-xs font-medium text-[#B83E0B]">
                  Atalhos da Ementa
                </p>
                <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  {MENU_CATEGORIES.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleCategoryLink(category.id)}
                      className="cursor-pointer truncate rounded-lg px-2.5 py-2 text-left text-sm text-[#575754] transition-colors hover:bg-[#F7F7F5] hover:text-[#141413]"
                    >
                      {category.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-[#F7F7F5] p-5 md:col-span-3">
                <div>
                  <p className="text-xs font-medium text-[#B83E0B]">
                    Reservas Diretas
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#141413] tabular-nums">
                    {RESTAURANT_INFO.phoneDisplay}
                  </p>
                  <p className="mt-1 text-xs text-[#575754]">
                    {RESTAURANT_INFO.addressLine1}, Colares
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Olá ${RESTAURANT_INFO.name}! Gostaria de reservar uma mesa.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="mt-4 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#D94E14] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#C2410C]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Abrir WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
