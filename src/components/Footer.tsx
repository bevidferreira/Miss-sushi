import { RESTAURANT_INFO, buildWhatsAppUrl } from '../data/menuData';
import { scrollToElementBelowHeader } from '../App';

export function Footer() {
  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    scrollToElementBelowHeader(sectionId);
  };

  return (
    <footer className="border-t border-neutral-200 bg-[#F7F7F5] py-12">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-display text-2xl font-semibold text-[#141413]">
            {RESTAURANT_INFO.name}
          </p>
          <p className="mt-1.5 text-sm text-[#575754]">
            {RESTAURANT_INFO.addressLine1}, {RESTAURANT_INFO.addressLine2}
          </p>
          <p className="mt-1 text-xs text-[#575754]">
            {RESTAURANT_INFO.phoneDisplay} · {RESTAURANT_INFO.inclusivity}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[#575754]">
          <a
            href="#ementa"
            onClick={(e) => handleAnchorClick(e, 'ementa')}
            className="transition-colors hover:text-[#141413]"
          >
            Ementa
          </a>
          <a
            href="#sobre"
            onClick={(e) => handleAnchorClick(e, 'sobre')}
            className="transition-colors hover:text-[#141413]"
          >
            Sobre
          </a>
          <a
            href="#localizacao"
            onClick={(e) => handleAnchorClick(e, 'localizacao')}
            className="transition-colors hover:text-[#141413]"
          >
            Localização
          </a>
          <a
            href={buildWhatsAppUrl(
              `Olá ${RESTAURANT_INFO.name}! Gostaria de reservar uma mesa.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#B83E0B] transition-colors hover:text-[#141413]"
          >
            WhatsApp Reservas
          </a>
        </div>
      </div>
    </footer>
  );
}
