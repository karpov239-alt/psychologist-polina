import { Currency, type PriceOption } from '@app-types/prices';

/**
 * Прайс-лист консультаций — единственный источник цен, валют и длительности.
 * Чтобы добавить или изменить позицию, достаточно дополнить этот список:
 * тексты, описание страницы и микроразметка собираются из него автоматически.
 * Первая позиция считается основной.
 */
export const PRICES: readonly PriceOption[] = [
  { price: 2500, currency: Currency.Rub, duration: '50 минут' },
  { price: 1500, currency: Currency.Rub, duration: '50 минут', note: 'для студентов' },
];

export function formatPrice(price: number, currency: Currency): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
}

/** Подпись одной позиции: «2 500 ₽ / 50 минут». */
export function formatPriceOption(option: PriceOption): string {
  return `${formatPrice(option.price, option.currency)} / ${option.duration}`;
}

/** Самая доступная позиция — для формулировки «от …». */
export function getMinPriceOption(options: readonly PriceOption[] = PRICES): PriceOption {
  return options.reduce((min, option) => (option.price < min.price ? option : min));
}

/** Диапазон цен для микроразметки: «1500-2500 RUB». */
export function formatPriceRange(options: readonly PriceOption[] = PRICES): string {
  const prices = options.map((option) => option.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const currency = options[0]?.currency ?? Currency.Rub;
  return min === max ? `${min} ${currency}` : `${min}-${max} ${currency}`;
}

/**
 * Цены одной строкой: «2 500 ₽ (для студентов — 1 500 ₽)».
 * Первая позиция — основная, остальные показываются с пояснением из `note`.
 */
export function formatPriceWithNotes(options: readonly PriceOption[] = PRICES): string {
  const [base, ...rest] = options;
  if (!base) return '';
  const baseText = formatPrice(base.price, base.currency);
  const restText = rest
    .map((option) =>
      option.note ? `${option.note} — ${formatPrice(option.price, option.currency)}` : formatPrice(option.price, option.currency),
    )
    .join(', ');
  return restText ? `${baseText} (${restText})` : baseText;
}
