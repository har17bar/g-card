import type { Locale } from '~/i18n/ui';
import type { Variant } from '~/components/mockups/Mockup.astro';

/**
 * Product lines. `source` documents why each item is listed (docs/DISCOVERY.md §1.2):
 *   banner    = on PrintPlace's own shop banner (strongest evidence)
 *   instagram = seen being produced in PrintPlace Instagram posts
 * TODO(owner): confirm wording, specs and order of importance for every entry.
 * Spec values are standard formats or services from the shop banner; anything
 * order-specific (material, quantity, timing) is "confirmed per order", never invented.
 */
export type MockupKind = 'card' | 'plastic' | 'sticker' | 'menu' | 'label' | 'badge' | 'uv';
export type SpecKey = 'format' | 'print' | 'finish' | 'options' | 'material';
type L<T = string> = Record<Locale, T>;

export interface Product {
  id: string;
  mockup: MockupKind;
  /** Sample design shown in product lists and the 'more products' shelf */
  sample: Variant;
  source: ('banner' | 'instagram')[];
  name: L;
  text: L;
  lead: L;
  tags: L<string[]>;
  uses: L<string[]>;
  specs: { key: SpecKey; value: L }[];
}

export const products: Product[] = [
  {
    id: 'business-cards',
    mockup: 'card',
    sample: 'bakery',
    source: ['banner', 'instagram'],
    name: { hy: 'Այցեքարտեր', ru: 'Визитки', en: 'Business cards' },
    text: {
      hy: 'Առաջին բանը, որ մնում է հաճախորդի ձեռքում։',
      ru: 'Первое, что остаётся в руках у клиента.',
      en: 'The first thing that stays in a client’s hand.',
    },
    lead: {
      hy: 'Այցեքարտը Ձեր բրենդի ամենափոքր մասն է, և հենց այն է, որ ամենից հաճախ հայտնվում է մարդկանց ձեռքում։ Տպում ենք թվային եղանակով, ցանկության դեպքում՝ լամինացիայով։',
      ru: 'Визитка — самая маленькая часть вашего бренда и именно та, что чаще всего оказывается в руках у людей. Печатаем цифровым способом, по желанию — с ламинацией.',
      en: 'A business card is the smallest piece of your brand, and the one people handle most often. Digitally printed, laminated if you like.',
    },
    tags: { hy: ['Թվային տպագրություն', 'Լամինացիա'], ru: ['Цифровая печать', 'Ламинация'], en: ['Digital print', 'Lamination'] },
    uses: {
      hy: ['Հանդիպումներ և բանակցություններ', 'Խանութի կամ սրահի վաճառասեղան', 'Ներդիր առաքվող պատվերներում', 'Նվեր և զեղչի կտրոններ'],
      ru: ['Встречи и переговоры', 'Стойка магазина или салона', 'Вложение в заказы с доставкой', 'Подарочные и скидочные купоны'],
      en: ['Meetings and introductions', 'Shop and salon counters', 'Inserts in delivered orders', 'Gift and discount vouchers'],
    },
    specs: [
      { key: 'format', value: { hy: '90 × 50 մմ՝ ստանդարտ', ru: '90 × 50 мм — стандарт', en: '90 × 50 mm, standard' } },
      { key: 'print', value: { hy: 'Թվային, գունավոր', ru: 'Цифровая, цветная', en: 'Digital, full colour' } },
      { key: 'finish', value: { hy: 'Լամինացիա', ru: 'Ламинация', en: 'Lamination' } },
    ],
  },
  {
    id: 'plastic-cards',
    mockup: 'plastic',
    sample: 'gift',
    source: ['banner'],
    name: { hy: 'Պլաստիկ քարտեր', ru: 'Пластиковые карты', en: 'Plastic cards' },
    text: {
      hy: 'Զեղչի, բոնուսային և նվեր քարտեր՝ շտրիխ կոդով կամ QR-ով։',
      ru: 'Дисконтные, бонусные и подарочные карты — со штрихкодом или QR.',
      en: 'Discount, loyalty and gift cards, with a barcode or QR code.',
    },
    lead: {
      hy: 'Զեղչի, բոնուսային և նվեր քարտեր, որոնք հաճախորդը պահում է դրամապանակում։ Բանկային քարտի չափ՝ շտրիխ կոդով կամ QR-ով։',
      ru: 'Дисконтные, бонусные и подарочные карты, которые клиент носит в кошельке. Размер банковской карты — со штрихкодом или QR.',
      en: 'Discount, loyalty and gift cards that customers keep in their wallet. Bank-card size, with a barcode or QR code.',
    },
    tags: { hy: ['Շտրիխ կոդ', 'QR'], ru: ['Штрихкод', 'QR'], en: ['Barcode', 'QR'] },
    uses: {
      hy: ['Զեղչի և կուտակային ծրագրեր', 'Նվեր քարտեր', 'Անդամակցության քարտեր', 'Բոնուսային ակցիաներ'],
      ru: ['Скидочные и накопительные программы', 'Подарочные карты', 'Клубные карты', 'Бонусные акции'],
      en: ['Discount and loyalty schemes', 'Gift cards', 'Membership cards', 'Bonus promotions'],
    },
    specs: [
      { key: 'format', value: { hy: '85,6 × 54 մմ՝ բանկային քարտի չափ', ru: '85,6 × 54 мм — как банковская', en: '85.6 × 54 mm, bank-card size' } },
      { key: 'options', value: { hy: 'Շտրիխ կոդ, QR կոդ', ru: 'Штрихкод, QR-код', en: 'Barcode, QR code' } },
    ],
  },
  {
    id: 'stickers-labels',
    mockup: 'sticker',
    sample: 'new',
    source: ['banner', 'instagram'],
    name: { hy: 'Սթիքերներ և պիտակներ', ru: 'Стикеры и этикетки', en: 'Stickers & labels' },
    text: {
      hy: 'Ինքնակպչուն սթիքերներ և ապրանքի պիտակներ՝ թերթով կամ գլանով։',
      ru: 'Самоклеящиеся стикеры и этикетки для товаров — листами или в рулоне.',
      en: 'Self-adhesive stickers and product labels, on sheets or rolls.',
    },
    lead: {
      hy: 'Ինքնակպչուն սթիքերներ տուփերի և փաթեթավորման համար, ապրանքային պիտակներ՝ թերթով կամ գլանով։',
      ru: 'Самоклеящиеся стикеры для коробок и упаковки, этикетки для товаров — листами или в рулоне.',
      en: 'Self-adhesive stickers for boxes and packaging, and product labels on sheets or rolls.',
    },
    tags: { hy: ['Ինքնակպչուն', 'Գլանային'], ru: ['Самоклейка', 'Рулон'], en: ['Self-adhesive', 'Roll labels'] },
    uses: {
      hy: ['Փաթեթավորում և տուփեր', 'Ապրանքային պիտակներ', 'Գնապիտակներ և շտրիխ կոդեր', 'Բրենդային սթիքերներ'],
      ru: ['Упаковка и коробки', 'Товарные этикетки', 'Ценники и штрихкоды', 'Брендовые стикеры'],
      en: ['Packaging and boxes', 'Product labels', 'Price tags and barcodes', 'Brand stickers'],
    },
    specs: [
      { key: 'material', value: { hy: 'Ինքնակպչուն թուղթ', ru: 'Самоклеящаяся бумага', en: 'Self-adhesive paper' } },
      { key: 'options', value: { hy: 'Թերթով կամ գլանով', ru: 'Листами или в рулоне', en: 'Sheets or rolls' } },
    ],
  },
  {
    id: 'menus-print',
    mockup: 'menu',
    sample: 'wine',
    source: ['banner', 'instagram'],
    name: { hy: 'Մենյուներ, բուկլետներ, թռուցիկներ', ru: 'Меню, буклеты, листовки', en: 'Menus, booklets & flyers' },
    text: {
      hy: 'Լամինացված մենյուներ, որոնք դիմանում են ամեն օրվան։',
      ru: 'Ламинированные меню, которые выдерживают каждый день.',
      en: 'Laminated menus built to survive daily service.',
    },
    lead: {
      hy: 'Մենյուներ, բուկլետներ և թռուցիկներ՝ գունավոր տպագրությամբ։ Լամինացված մենյուն դիմանում է ամեն օրվա օգտագործմանը։',
      ru: 'Меню, буклеты и листовки в цветной печати. Ламинированное меню выдерживает ежедневную работу.',
      en: 'Menus, booklets and flyers in full colour. A laminated menu stands up to daily service.',
    },
    tags: { hy: ['Գունավոր տպագրություն', 'Լամինացիա'], ru: ['Цветная печать', 'Ламинация'], en: ['Colour print', 'Lamination'] },
    uses: {
      hy: ['Սրճարաններ և ռեստորաններ', 'Ակցիաներ և բացումներ', 'Ապրանքների ներկայացում', 'Միջոցառումների ծրագրեր'],
      ru: ['Кафе и рестораны', 'Акции и открытия', 'Презентация товаров', 'Программы мероприятий'],
      en: ['Cafés and restaurants', 'Promotions and openings', 'Product overviews', 'Event programmes'],
    },
    specs: [
      { key: 'print', value: { hy: 'Գունավոր', ru: 'Цветная', en: 'Full colour' } },
      { key: 'finish', value: { hy: 'Լամինացիա', ru: 'Ламинация', en: 'Lamination' } },
    ],
  },
  {
    id: 'badges',
    mockup: 'badge',
    sample: 'speaker',
    source: ['instagram'],
    name: { hy: 'Բեյջեր և միջոցառումներ', ru: 'Бейджи и мероприятия', en: 'Badges & events' },
    text: {
      hy: 'Ակրեդիտացիոն բեյջեր և անվանական թիթեղներ։',
      ru: 'Аккредитационные бейджи и именные таблички.',
      en: 'Accreditation badges and name plates.',
    },
    lead: {
      hy: 'Ակրեդիտացիոն բեյջեր միջոցառումների համար և անվանական թիթեղներ աշխատակիցների համար։',
      ru: 'Аккредитационные бейджи для мероприятий и именные таблички для сотрудников.',
      en: 'Accreditation badges for events and name plates for staff.',
    },
    tags: { hy: ['Միջոցառումներ'], ru: ['Мероприятия'], en: ['Events'] },
    uses: {
      hy: ['Կոնֆերանսներ և մրցաշարեր', 'Փառատոներ', 'Աշխատակիցների բեյջեր', 'Կամավորներ և կազմակերպիչներ'],
      ru: ['Конференции и турниры', 'Фестивали', 'Бейджи сотрудников', 'Волонтёры и организаторы'],
      en: ['Conferences and tournaments', 'Festivals', 'Staff badges', 'Volunteers and organisers'],
    },
    specs: [
      { key: 'options', value: { hy: 'Բեյջ, անվանական թիթեղ', ru: 'Бейдж, именная табличка', en: 'Badge, name plate' } },
    ],
  },
  {
    id: 'uv-print',
    mockup: 'uv',
    sample: 'coaster',
    source: ['banner'],
    name: { hy: 'UV տպագրություն', ru: 'УФ-печать', en: 'UV printing' },
    text: {
      hy: 'Վառ, դիմացկուն տպագրություն անմիջապես նյութի վրա։',
      ru: 'Яркая стойкая печать прямо на материале.',
      en: 'Vivid, durable print straight onto the material.',
    },
    lead: {
      hy: 'UV տպագրությունը վառ գույներով պատկերը տպում է անմիջապես նյութի մակերեսին։ Հարմար է ցուցանակների, նվերների և բրենդավորման համար։',
      ru: 'УФ-печать наносит яркое изображение прямо на поверхность материала. Подходит для табличек, подарков и брендирования.',
      en: 'UV printing puts vivid colour straight onto the surface of the material. Good for signs, gifts and branding.',
    },
    tags: { hy: ['UV'], ru: ['УФ'], en: ['UV'] },
    uses: {
      hy: ['Ցուցանակներ և թիթեղներ', 'Անհատական նվերներ', 'Բրենդավորված ապրանքներ', 'Ինտերիերի դեկոր'],
      ru: ['Таблички и вывески', 'Персональные подарки', 'Брендированная продукция', 'Декор интерьера'],
      en: ['Signs and plates', 'Personalised gifts', 'Branded merchandise', 'Interior decor'],
    },
    specs: [
      { key: 'print', value: { hy: 'UV, անմիջապես մակերեսին', ru: 'УФ, прямо на поверхность', en: 'UV, direct to surface' } },
      // TODO(owner): list of printable materials (Yandex lists wood, plastic, metal, leather…)
      { key: 'material', value: { hy: 'Ճշտում ենք Ձեր նյութի համար', ru: 'Уточняем под ваш материал', en: 'Confirmed for your material' } },
    ],
  },
];

export const productById = (id: string) => products.find((p) => p.id === id)!;

/** Walk-in services, all listed on the shop banner (VERIFIED). */
export const quickServices: Record<Locale, string[]> = {
  hy: ['Պատճենահանում', 'Սքանավորում', 'Լամինացիա', 'Գունավոր տպագրություն'],
  ru: ['Ксерокопия', 'Сканирование', 'Ламинация', 'Цветная печать'],
  en: ['Copying', 'Scanning', 'Lamination', 'Colour printing'],
};
