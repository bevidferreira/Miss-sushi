import { useMemo, useState } from 'react';
import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  MENU_CATEGORIES,
  RESTAURANT_INFO,
  buildWhatsAppUrl,
  formatPrice,
} from '../data/menuData';

interface ReservationSectionProps {
  cart: Record<string, number>;
}

const ALL_ITEMS = MENU_CATEGORIES.flatMap((cat) => cat.items);

export function ReservationSection({ cart }: ReservationSectionProps) {
  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [name, setName] = useState('');
  const [date, setDate] = useState(todayIso);
  const [time, setTime] = useState('20:00');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');
  const [includeSelection, setIncludeSelection] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const selectedEntries = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const found = ALL_ITEMS.find((i) => i.id === id);
        return found ? { item: found, qty } : null;
      })
      .filter((entry): entry is { item: (typeof ALL_ITEMS)[number]; qty: number } =>
        Boolean(entry)
      );
  }, [cart]);

  const selectionTotal = selectedEntries.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0
  );

  const buildReservationMessage = () => {
    const cleanName = name.trim() || 'Cliente';
    const lines = [
      `Olá ${RESTAURANT_INFO.name}! Gostaria de reservar uma mesa:`,
      `• Nome: ${cleanName}`,
      `• Pessoas: ${guests}`,
      `• Data: ${date}`,
      `• Hora: ${time}`,
    ];

    if (includeSelection && selectedEntries.length > 0) {
      lines.push('');
      lines.push('Seleção de pratos da ementa:');
      for (const { item, qty } of selectedEntries) {
        lines.push(`• ${qty}x ${item.name} (${formatPrice(item.price * qty)})`);
      }
      lines.push(`Total estimado: ${formatPrice(selectionTotal)}`);
    }

    if (notes.trim()) {
      lines.push('');
      lines.push(`Observações: ${notes.trim()}`);
    }

    return lines.join('\n');
  };

  const whatsappUrl = buildWhatsAppUrl(buildReservationMessage());

  const handleValidateAndPrepare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Por favor, indique o seu nome para a reserva.');
      setSubmittedUrl(null);
      return;
    }
    if (!date || !time) {
      setErrorMsg('Selecione a data e o horário pretendidos.');
      setSubmittedUrl(null);
      return;
    }
    setErrorMsg('');
    setSubmittedUrl(whatsappUrl);
  };

  return (
    <section id="localizacao" className="scroll-mt-24 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* WhatsApp Reservation Form */}
          <div
            id="reservar"
            className="scroll-mt-24 rounded-xl border border-neutral-200 bg-[#F7F7F5] p-6 sm:p-8 lg:col-span-7"
          >
            <p className="text-sm font-medium text-[#B83E0B]">
              Reservas pelo WhatsApp
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#141413] [text-wrap:balance]">
              Reserve a sua mesa em segundos
            </h2>
            <p className="mt-2 text-sm text-[#575754]">
              Preencha os dados da sua visita para gerar a mensagem direta para o WhatsApp oficial ({RESTAURANT_INFO.phoneDisplay}).
            </p>

            <form onSubmit={handleValidateAndPrepare} className="mt-6 space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-xs font-medium text-[#575754]"
                  >
                    Nome completo
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="Ex.: Mariana Silva"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#575754]/60 focus:border-[#D94E14] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-guests"
                    className="block text-xs font-medium text-[#575754]"
                  >
                    Número de pessoas
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#D94E14] focus:outline-none"
                  >
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'pessoa' : 'pessoas'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-xs font-medium text-[#575754]"
                  >
                    Data da reserva
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    required
                    min={todayIso}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#141413] tabular-nums focus:border-[#D94E14] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-time"
                    className="block text-xs font-medium text-[#575754]"
                  >
                    Horário
                  </label>
                  <select
                    id="res-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#141413] tabular-nums focus:border-[#D94E14] focus:outline-none"
                  >
                    {[
                      '12:30',
                      '13:00',
                      '13:30',
                      '14:00',
                      '19:00',
                      '19:30',
                      '20:00',
                      '20:30',
                      '21:00',
                      '21:30',
                      '22:00',
                    ].map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-notes"
                  className="block text-xs font-medium text-[#575754]"
                >
                  Observações (opcional)
                </label>
                <textarea
                  id="res-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex.: preferência de mesa, alergias alimentares ou ocasião especial"
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#575754]/60 focus:border-[#D94E14] focus:outline-none"
                />
              </div>

              {selectedEntries.length > 0 ? (
                <div className="rounded-lg border border-neutral-200 bg-white p-4">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={includeSelection}
                      onChange={(e) => setIncludeSelection(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#D94E14]"
                    />
                    <span className="text-sm text-[#141413]">
                      Incluir seleção da ementa na mensagem ({selectedEntries.reduce((s, e) => s + e.qty, 0)}{' '}
                      itens · <span className="tabular-nums">{formatPrice(selectionTotal)}</span>)
                    </span>
                  </label>
                </div>
              ) : null}

              {errorMsg ? (
                <p role="alert" className="text-sm font-medium text-[#B83E0B]">
                  {errorMsg}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {name.trim() ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSubmittedUrl(whatsappUrl)}
                    className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#D94E14] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Confirmar no WhatsApp
                  </a>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg bg-[#D94E14] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Confirmar no WhatsApp
                  </button>
                )}

                <a
                  href={buildWhatsAppUrl(
                    `Olá ${RESTAURANT_INFO.name}! Gostaria de reservar uma mesa.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-[#141413] whitespace-nowrap shrink-0 transition-colors hover:border-neutral-400 hover:bg-neutral-50"
                >
                  Conversar diretamente
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {submittedUrl ? (
                <p className="text-xs text-[#575754]">
                  Mensagem preparada para {RESTAURANT_INFO.phoneDisplay}. Caso a janela não abra automaticamente, utilize o botão acima.
                </p>
              ) : null}
            </form>
          </div>

          {/* Location & Direct Contact Card */}
          <div className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-[#F7F7F5] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#B83E0B]">Visite-nos</p>
              <h3 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#141413]">
                {RESTAURANT_INFO.region}
              </h3>

              <div className="mt-6 space-y-5 border-t border-neutral-200 pt-6">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#D94E14]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#575754]">Morada</p>
                    <p className="mt-0.5 text-sm font-medium text-[#141413]">
                      {RESTAURANT_INFO.addressLine1}
                    </p>
                    <p className="text-sm text-[#575754]">
                      {RESTAURANT_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#D94E14]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#575754]">Telefone &amp; WhatsApp</p>
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="mt-0.5 block text-sm font-semibold text-[#141413] tabular-nums hover:text-[#B83E0B]"
                    >
                      {RESTAURANT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-neutral-200 pt-6 text-sm text-[#575754]">
                <p>Preço médio: {RESTAURANT_INFO.priceRange}</p>
                <p className="mt-1">{RESTAURANT_INFO.inclusivity}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-[#141413] transition-colors hover:border-neutral-400 hover:bg-neutral-50"
              >
                Abrir direções no Google Maps
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
