import { RESTAURANT_INFO, getAssetUrl } from '../data/menuData';

export function AboutSection() {
  return (
    <section id="sobre" className="scroll-mt-24 border-b border-neutral-200 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#B83E0B]">Sobre o Restaurante</p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#141413] [text-wrap:balance] sm:text-4xl">
              Tradição japonesa com o ritmo descontraído de Colares
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#575754]">
              Localizado na {RESTAURANT_INFO.addressLine1}, em {RESTAURANT_INFO.region}, o{' '}
              <strong className="font-semibold text-[#141413]">
                {RESTAURANT_INFO.name}
              </strong>{' '}
              combina cortes clássicos de sashimi e nigiri com criações contemporâneas como gunkan de trufa negra, uramaki sem alga e poke bowls preparadas na hora.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#575754]">
              Com uma faixa média de <span className="font-medium text-[#141413]">{RESTAURANT_INFO.priceRange}</span>, acolhemos jantares a dois, encontros de amigos à volta de um combinado Mari e celebrações acompanhadas pelas nossas sangrias em jarro.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-6">
              <div>
                <dt className="text-xs text-[#575754]">Preço Médio</dt>
                <dd className="mt-1 text-sm font-medium text-[#141413] tabular-nums">
                  {RESTAURANT_INFO.priceRange}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#575754]">Especialidades</dt>
                <dd className="mt-1 text-sm font-medium text-[#141413]">
                  Gunkan, Nigiri &amp; Combinados
                </dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-[#F7F7F5]">
              <img
                src={getAssetUrl('assets/products/uru-california-salmon.jpg')}
                alt="Urumaki California Salmão preparado no Miss Sushi"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-[#F7F7F5]">
              <img
                src={getAssetUrl('assets/products/poke-miss.jpg')}
                alt="Taça Miss Poke com salmão fresco, abacate e caju tostado"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-[#F7F7F5]">
              <img
                src={getAssetUrl('assets/products/hot-hosso-salmao.jpg')}
                alt="Hot Hosso Salmão estaladiço"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-[#F7F7F5]">
              <img
                src={getAssetUrl('assets/products/gun-salmon.jpg')}
                alt="Gunkan de Salmão com ovo de codorniz e trufa negra"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
