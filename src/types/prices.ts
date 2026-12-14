export enum Currency {
  Rub = 'RUB',
}

export interface PriceOption {
  /** Стоимость в единицах валюты, например 2500 или 1500.5. */
  price: number;
  /** Валюта стоимости. */
  currency: Currency;
  /** Продолжительность, например «50 минут». */
  duration: string;
  /** Необязательная пометка, например «для студентов». */
  note?: string;
}
