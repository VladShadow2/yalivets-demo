import balcony from '../assets/balcony.webp'
import bedroom from '../assets/bedroom.webp'
import facade from '../assets/facade.webp'
import kitchen from '../assets/kitchen.webp'
import living from '../assets/living.webp'

/**
 * Єдине місце для даних власника.
 * Ціни, інші будинки й тексти змінюються тут.
 * Токен Telegram і chat id сюди не додавати — лише серверні секрети у фінальній версії.
 */

export type Photo = {
  src: string
  width: number
  height: number
  alt: string
  caption: string
}

export type Stay = {
  id: string
  title: string
  guests: number
  bedrooms: number
  description: string
  facts: string[]
  included: string[]
  extrasNote: string
  photo: Photo
}

export type PriceSeason = {
  label: string
  amountUah: number
  unit: 'доба'
}

export const site = {
  name: 'Садиба «Ялівець»',
  shortName: 'Ялівець',
  heroTitle: 'Садиба “Ялівець”',
  heroKicker: 'Татарів, Карпати',
  heroLead: 'Котедж у Татарові для відпочинку сім’єю чи з друзями',
  locality: 'Татарів',
  region: 'Івано-Франківська область',
  /** Для демо: адреса з Google і RestLib. Розбіжність із № 80 — у README. */
  address: 'вул. Незалежності, 764',
  phoneDisplay: '+380 67 591 88 86',
  phoneTel: 'tel:+380675918886',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=%D0%A1%D0%B0%D0%B4%D0%B8%D0%B1%D0%B0+%D0%AF%D0%BB%D1%96%D0%B2%D0%B5%D1%86%D1%8C+%D0%A2%D0%B0%D1%82%D0%B0%D1%80%D1%96%D0%B2',
  bookingUrl: 'https://www.booking.com/hotel/ua/sadiba-quot-ialiviets-quot.uk.html',
  inquiryTitle: 'Нова заявка · Садиба “Ялівець”',
}

export const heroPhoto: Photo = {
  src: facade,
  width: 997,
  height: 665,
  alt: 'Зимовий фасад дерев’яного котеджу садиби «Ялівець» у Татарові',
  caption: 'Фасад котеджу взимку',
}

/** null — прайсу ще немає, суми на сайті не показуємо. */
export const priceList: PriceSeason[] | null = null

export const stays: Stay[] = [
  {
    id: 'kotedzh',
    title: 'Котедж',
    guests: 8,
    bedrooms: 4,
    description:
      'Окремий дерев’яний котедж для родини або компанії друзів. Усередині є вітальня з каміном, а на території — паркування й дитячий майданчик.',
    facts: ['До 8 гостей', '4 спальні', 'Обладнана кухня'],
    included: ['Wi\u2011Fi', 'Паркування', 'Дитячий майданчик'],
    extrasNote: 'Доступність додаткових послуг уточнюйте у власника',
    photo: {
      src: living,
      width: 1000,
      height: 370,
      alt: 'Вітальня котеджу з каміном, диваном і дерев’яними сходами',
      caption: 'Вітальня з каміном',
    },
  },
]

export const gallery: Photo[] = [
  heroPhoto,
  {
    src: living,
    width: 1000,
    height: 370,
    alt: 'Вітальня котеджу з каміном, диваном і дерев’яними сходами',
    caption: 'Вітальня з каміном',
  },
  {
    src: kitchen,
    width: 1000,
    height: 370,
    alt: 'Кухня котеджу з холодильником, плитою та обіднім столом',
    caption: 'Обладнана кухня',
  },
  {
    src: bedroom,
    width: 1000,
    height: 370,
    alt: 'Спальня з двоспальним ліжком, шафою та вікном',
    caption: 'Спальня',
  },
  {
    src: balcony,
    width: 997,
    height: 665,
    alt: 'Дерев’яний балкон котеджу зі столом і лавами, за вікном зимовий Татарів',
    caption: 'Балкон',
  },
]

export function bookingUrlFor(checkin?: string, checkout?: string, guests?: number): string {
  const url = new URL(site.bookingUrl)
  if (checkin) url.searchParams.set('checkin', checkin)
  if (checkout) url.searchParams.set('checkout', checkout)
  if (guests && guests > 0) url.searchParams.set('group_adults', String(guests))
  return url.toString()
}
