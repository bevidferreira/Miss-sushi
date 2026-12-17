import { useState } from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { RESTAURANT_INFO, buildWhatsAppUrl } from '../data/menuData';

interface HeroProps {
  onReserveClick: () => void;
}

export function Hero({ onReserveClick }: HeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const quickWhatsAppHref = buildWhatsAppUrl(
    'Olá Miss Sushi Japanese! Gostaria de fazer uma reserva de mesa.'
  );

  return (
    <section id="topo" className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium tracking-wide text-[#B83E0B]">
              {RESTAURANT_INFO.region} · {RESTAURANT_INFO.addressLine1}
            </p>

            <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-[#141413] [text-wrap:balance] sm:text-5xl lg:text-[3.5rem]">
              Um oásis de sushi e sabores japoneses em Colares
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#575754] sm:text-[17px]">
              {RESTAURANT_INFO.tagline} Peixe fresco selecionado, nigiris e gunkans de autor, combinados para partilhar e cocktails preparados no momento junto à costa de Sintra.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onReserveClick}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg bg-[#D94E14] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Reservar no WhatsApp
              </button>

              <a
                href="#ementa"
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-3 text-sm font-medium text-[#141413] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-neutral-400 hover:bg-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E14]"
              >
                Explorar Ementa
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#575754]">
              <span>
                WhatsApp direto:{' '}
                <a
                  href={quickWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#141413] underline decoration-neutral-300 underline-offset-4 hover:decoration-[#D94E14]"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </span>
              <span aria-hidden="true">·</span>
              <span>{RESTAURANT_INFO.inclusivity}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-neutral-200 bg-[#F7F7F5] sm:min-h-[380px]">
              {!heroImgFailed ? (
                <img
                  src="/assets/hero_sushi_boat.jpg"
                  alt="Barco combinado de sushi fresco no Miss Sushi Japanese em Colares"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-[#F7F7F5] p-8 text-center">
                  <span className="font-display text-3xl font-semibold text-[#141413]">
                    Miss Sushi Japanese
                  </span>
                  <span className="mt-2 text-sm text-[#575754]">
                    Combinados de Autor · Colares, Sintra
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-medium text-white/85">
                    Sugestão da Casa
                  </p>
                  <p className="font-display mt-0.5 text-xl font-semibold text-white">
                    Combinado Mari &amp; Gunkan Uzura
                  </p>
                </div>
                <span className="text-sm font-medium text-white tabular-nums whitespace-nowrap">
                  50 Pçs · €49,99
                </span>
              </div>
            </div>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-neutral-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs text-[#575754]">Classificação Google</dt>
            <dd className="mt-1 text-base font-semibold text-[#141413] tabular-nums">
              {RESTAURANT_INFO.rating} ★ ({RESTAURANT_INFO.reviewCount} críticas)
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#575754]">Preço Médio</dt>
            <dd className="mt-1 text-base font-semibold text-[#141413] tabular-nums">
              {RESTAURANT_INFO.priceRange}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#575754]">Morada</dt>
            <dd className="mt-1 text-base font-semibold text-[#141413]">
              {RESTAURANT_INFO.addressLine1}, Colares
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#575754]">Telefone &amp; WhatsApp</dt>
            <dd className="mt-1 text-base font-semibold text-[#141413] tabular-nums">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="transition-colors hover:text-[#B83E0B]"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
