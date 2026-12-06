/**
 * UI copy. Armenian is the source language; RU/EN are adaptations.
 * TODO(owner): all copy needs native-speaker review before launch.
 */
export const locales = ['hy', 'ru', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'hy';

export const langMeta: Record<Locale, { label: string; name: string; htmlLang: string; og: string }> = {
  hy: { label: 'ՀԱՅ', name: 'Հայերեն', htmlLang: 'hy', og: 'hy_AM' },
  ru: { label: 'РУС', name: 'Русский', htmlLang: 'ru', og: 'ru_RU' },
  en: { label: 'ENG', name: 'English', htmlLang: 'en', og: 'en_US' },
};

export const localePath = (locale: Locale, path = '/') =>
  (locale === defaultLocale ? '' : `/${locale}`) + (path.startsWith('/') ? path : `/${path}`);

const hy = {
  meta: {
    title: 'PrintPlace — տպագրատուն Երևանում, Դավթաշեն',
    description:
      'Այցեքարտեր, պլաստիկ քարտեր, սթիքերներ, պիտակներ, մենյուներ և UV տպագրություն Երևանում։ Ուղարկեք ֆայլը WhatsApp-ով։',
  },
  skip: 'Անցնել բովանդակությանը',
  nav: { home: 'Գլխավոր', products: 'Արտադրանք', details: 'Մանրուքներ', process: 'Ինչպես պատվիրել', visit: 'Հասցե', contact: 'Կոնտակտներ' },
  menu: 'Մենյու',
  close: 'Փակել',
  writeUs: 'Գրել մեզ',
  call: 'Զանգահարել',
  whatsapp: 'Գրել WhatsApp-ով',
  hero: {
    slug: ['Տպագրատուն', 'Երևան, Դավթաշեն'],
    title: ['Տպագրություն,', 'որը հաճելի է', 'ձեռքում պահել'],
    lead: 'Այցեքարտեր, պլաստիկ քարտեր, սթիքերներ, մենյուներ և UV տպագրություն։ Ուղարկեք ֆայլը WhatsApp-ով, և մենք կպատասխանենք մանրամասներով։',
    rating: 'գնահատական',
    scroll: 'Թերթեք',
  },
  stackTags: {
    card: 'Այցեքարտ',
    plastic: 'Պլաստիկ քարտ',
    sticker: 'Սթիքեր',
    menu: 'Մենյու · լամինացիա',
    label: 'Պիտակ',
    badge: 'Բեյջ',
  },
  products: {
    slug: 'Արտադրանք',
    title: 'Ինչ ենք տպում',
    intro: 'Ամենօրյա բիզնես տպագրությունից մինչև միջոցառումների պատվերներ։ Ընտրեք ապրանքը և գրեք մեզ՝ կպատասխանենք մանրամասներով։',
    ask: 'Հարցնել',
    more: 'Մանրամասն',
    waText: (p: string) => `Բարև Ձեզ։ Հետաքրքրում է՝ ${p}։`,
  },
  details: {
    slug: 'Մանրուքներ',
    title: 'Տարբերությունը երևում է մոտիկից',
    items: [
      { t: 'Լամինացիա', d: 'Պաշտպանում է մենյուն, քարտը կամ փաստաթուղթը ջրից, բծերից և մաշվածությունից։' },
      { t: 'Պլաստիկ քարտեր', d: 'Զեղչի և բոնուսային քարտեր, որոնք ամիսներով մնում են հաճախորդի դրամապանակում։' },
      { t: 'Ինքնակպչուն սթիքերներ', d: 'Տուփերի, փաթեթավորման և ապրանքների համար՝ Ձեր դիզայնով։' },
    ],
    note: 'Նկարներում՝ նմուշային դիզայններ։ Մեր իրական աշխատանքները՝ Instagram-ում',
  },
  process: {
    slug: 'Պատվեր',
    title: 'Ինչպես պատվիրել',
    steps: [
      { t: 'Գրեք կամ զանգեք', d: 'WhatsApp, Instagram կամ հեռախոս՝ ինչպես Ձեզ հարմար է։' },
      { t: 'Ուղարկեք ֆայլը', d: 'Ունե՞ք պատրաստի դիզայն՝ ուղարկեք։ Չունե՞ք՝ կօգնենք։' },
      { t: 'Ճշտում ենք մանրամասները', d: 'Չափս, նյութ, քանակ և ժամկետ՝ նախքան տպելը։' },
      { t: 'Տպում ենք', d: 'Կտեղեկացնենք, երբ պատրաստ լինի։ Վերցրեք Դավթաշենից։' },
    ],
  },
  visit: {
    slug: 'Հասցե',
    title: 'Եկեք մեզ մոտ',
    city: 'Երևան',
    address: 'Դավթաշեն, 3-րդ թաղամաս, 12/6',
    directions: 'Մուտքը շենքի տակ է՝ մի քանի աստիճան ներքև։ Փնտրեք «XEROX · SCAN · PRINT» ցուցանակը։',
    hours: 'Աշխատանքային ժամեր',
    schedule: [['Երկ–Ուրբ՝', '10:00–19:00'], ['Շբթ՝', '10:00–13:00'], ['Կիր՝', 'փակ է']] as [string, string][],
    quick: 'Տեղում՝ արագ',
    yandex: 'Yandex Maps',
    google: 'Google Maps',
    reviews: 'Կարդալ կարծիքները',
    ratingNote: (n: number) => `${n} գնահատական Yandex Maps-ում`,
  },
  cta: {
    title: ['Գրեք մեզ։', 'Մնացածը՝ թղթի վրա։'],
    text: 'Ուղարկեք ֆայլը կամ նկարագրեք գաղափարը՝ կպատասխանենք մանրամասներով։',
  },
  product: {
    slug: 'Արտադրանք',
    ask: 'Հարցնել WhatsApp-ով',
    specsTitle: 'Տեխնիկական տվյալներ',
    ticket: 'Պատվերի թերթիկ',
    labels: { format: 'Ֆորմատ', print: 'Տպագրություն', finish: 'Մշակում', options: 'Տարբերակներ', material: 'Նյութ' },
    qty: ['Քանակ և ժամկետ', 'Ճշտում ենք յուրաքանչյուր պատվերի համար'],
    specNote: 'Վերջնական տվյալները համաձայնեցնում ենք մինչև տպելը։',
    usesTitle: 'Որտեղ է պետք',
    sample: 'Նկարում՝ նմուշային դիզայն',
    other: 'Այլ արտադրանք',
    metaTitle: (n: string) => `${n} Երևանում — PrintPlace`,
  },
  productsPage: {
    metaTitle: 'Արտադրանք — PrintPlace, տպագրատուն Երևանում',
    quickTitle: 'Նաև՝ տեղում և արագ',
  },
  contactPage: {
    metaTitle: 'Կոնտակտներ — PrintPlace, Դավթաշեն, Երևան',
    metaDescription: 'PrintPlace-ի հեռախոսներ, WhatsApp, Instagram և հասցե՝ Դավթաշեն, 3-րդ թաղամաս, 12/6, Երևան։',
    slug: 'Կոնտակտներ',
    title: ['Գրեք, զանգեք', 'կամ եկեք մեզ մոտ'],
    text: 'Ամենաարագ ճանապարհը WhatsApp-ն է՝ ուղարկեք ֆայլը կամ նկարագրեք, թե ինչ է պետք։',
  },
  notFound: { title: 'Էջը չի գտնվել', text: 'Հնարավոր է՝ հղումը փոխվել է։', back: 'Գլխավոր էջ' },
  footer: {
    tagline: 'Տպագրատուն Երևանում',
    follow: 'Հետևեք',
    contact: 'Կապ',
    explore: 'Կայքում',
  },
};

type Dict = typeof hy;

const ru: Dict = {
  meta: {
    title: 'PrintPlace — типография в Ереване, Давташен',
    description:
      'Визитки, пластиковые карты, стикеры, этикетки, меню и УФ-печать в Ереване. Отправьте файл в WhatsApp.',
  },
  skip: 'Перейти к содержанию',
  nav: { home: 'Главная', products: 'Продукция', details: 'Детали', process: 'Как заказать', visit: 'Адрес', contact: 'Контакты' },
  menu: 'Меню',
  close: 'Закрыть',
  writeUs: 'Написать',
  call: 'Позвонить',
  whatsapp: 'Написать в WhatsApp',
  hero: {
    slug: ['Типография', 'Ереван, Давташен'],
    title: ['Печать,', 'которую приятно', 'держать в руках'],
    lead: 'Визитки, пластиковые карты, стикеры, меню и УФ-печать. Отправьте файл в WhatsApp — мы ответим со всеми деталями.',
    rating: 'оценок',
    scroll: 'Листайте',
  },
  stackTags: {
    card: 'Визитка',
    plastic: 'Пластиковая карта',
    sticker: 'Стикер',
    menu: 'Меню · ламинация',
    label: 'Этикетка',
    badge: 'Бейдж',
  },
  products: {
    slug: 'Продукция',
    title: 'Что мы печатаем',
    intro: 'От ежедневной печати для бизнеса до заказов для мероприятий. Выберите продукт и напишите нам — ответим с деталями.',
    ask: 'Спросить',
    more: 'Подробнее',
    waText: (p: string) => `Здравствуйте! Интересует: ${p}.`,
  },
  details: {
    slug: 'Детали',
    title: 'Разница видна вблизи',
    items: [
      { t: 'Ламинация', d: 'Защищает меню, карту или документ от воды, пятен и износа.' },
      { t: 'Пластиковые карты', d: 'Дисконтные и бонусные карты, которые месяцами живут в кошельке клиента.' },
      { t: 'Самоклеящиеся стикеры', d: 'Для коробок, упаковки и товаров — с вашим дизайном.' },
    ],
    note: 'На изображениях — образцы дизайна. Наши реальные работы — в Instagram',
  },
  process: {
    slug: 'Заказ',
    title: 'Как заказать',
    steps: [
      { t: 'Напишите или позвоните', d: 'WhatsApp, Instagram или телефон — как вам удобно.' },
      { t: 'Отправьте файл', d: 'Есть готовый дизайн — присылайте. Нет — поможем.' },
      { t: 'Уточняем детали', d: 'Размер, материал, тираж и сроки — до печати.' },
      { t: 'Печатаем', d: 'Сообщим, когда всё будет готово. Забрать можно в Давташене.' },
    ],
  },
  visit: {
    slug: 'Адрес',
    title: 'Приходите к нам',
    city: 'Ереван',
    address: 'Давташен, 3-й квартал, 12/6',
    directions: 'Вход под зданием — несколько ступенек вниз. Ищите вывеску «XEROX · SCAN · PRINT».',
    hours: 'Часы работы',
    schedule: [['Пн–Пт:', '10:00–19:00'], ['Сб:', '10:00–13:00'], ['Вс:', 'выходной']] as [string, string][],
    quick: 'На месте — быстро',
    yandex: 'Яндекс Карты',
    google: 'Google Maps',
    reviews: 'Читать отзывы',
    ratingNote: (n: number) => `${n} оценок на Яндекс Картах`,
  },
  cta: {
    title: ['Напишите нам.', 'Остальное — на бумаге.'],
    text: 'Отправьте файл или опишите идею — мы ответим со всеми деталями.',
  },
  product: {
    slug: 'Продукция',
    ask: 'Спросить в WhatsApp',
    specsTitle: 'Характеристики',
    ticket: 'Бланк заказа',
    labels: { format: 'Формат', print: 'Печать', finish: 'Отделка', options: 'Варианты', material: 'Материал' },
    qty: ['Тираж и сроки', 'Уточняем для каждого заказа'],
    specNote: 'Окончательные параметры согласуем до печати.',
    usesTitle: 'Где пригодится',
    sample: 'На изображении — образец дизайна',
    other: 'Другая продукция',
    metaTitle: (n: string) => `${n} в Ереване — PrintPlace`,
  },
  productsPage: {
    metaTitle: 'Продукция — PrintPlace, типография в Ереване',
    quickTitle: 'А также — быстро и на месте',
  },
  contactPage: {
    metaTitle: 'Контакты — PrintPlace, Давташен, Ереван',
    metaDescription: 'Телефоны, WhatsApp, Instagram и адрес PrintPlace: Давташен, 3-й квартал, 12/6, Ереван.',
    slug: 'Контакты',
    title: ['Напишите, позвоните', 'или зайдите к нам'],
    text: 'Быстрее всего — через WhatsApp: отправьте файл или опишите, что нужно.',
  },
  notFound: { title: 'Страница не найдена', text: 'Возможно, ссылка изменилась.', back: 'На главную' },
  footer: {
    tagline: 'Типография в Ереване',
    follow: 'Мы в соцсетях',
    contact: 'Контакты',
    explore: 'На сайте',
  },
};

const en: Dict = {
  meta: {
    title: 'PrintPlace — print studio in Yerevan, Davtashen',
    description:
      'Business cards, plastic cards, stickers, labels, menus and UV printing in Yerevan. Send your file on WhatsApp.',
  },
  skip: 'Skip to content',
  nav: { home: 'Home', products: 'Products', details: 'Details', process: 'How to order', visit: 'Visit', contact: 'Contact' },
  menu: 'Menu',
  close: 'Close',
  writeUs: 'Message us',
  call: 'Call',
  whatsapp: 'Message on WhatsApp',
  hero: {
    slug: ['Print studio', 'Yerevan, Davtashen'],
    title: ['Print that', 'feels good', 'in your hands'],
    lead: 'Business cards, plastic cards, stickers, menus and UV printing. Send your file on WhatsApp and we’ll reply with the details.',
    rating: 'ratings',
    scroll: 'Scroll',
  },
  stackTags: {
    card: 'Business card',
    plastic: 'Plastic card',
    sticker: 'Sticker',
    menu: 'Menu · laminated',
    label: 'Label',
    badge: 'Badge',
  },
  products: {
    slug: 'Products',
    title: 'What we print',
    intro: 'From everyday business print to event orders. Pick a product and message us. We’ll reply with the details.',
    ask: 'Ask',
    more: 'Details',
    waText: (p: string) => `Hello! I’m interested in: ${p}.`,
  },
  details: {
    slug: 'Details',
    title: 'The difference shows up close',
    items: [
      { t: 'Lamination', d: 'Protects menus, cards and documents from water, stains and wear.' },
      { t: 'Plastic cards', d: 'Discount and loyalty cards that live in a customer’s wallet for months.' },
      { t: 'Self-adhesive stickers', d: 'For boxes, packaging and products, in your own design.' },
    ],
    note: 'Pictured: sample designs. See our real work on Instagram',
  },
  process: {
    slug: 'Ordering',
    title: 'How to order',
    steps: [
      { t: 'Message or call', d: 'WhatsApp, Instagram or phone, whichever suits you.' },
      { t: 'Send your file', d: 'Have a design? Send it. Don’t have one? We’ll help.' },
      { t: 'We confirm the details', d: 'Size, material, quantity and timing, before anything is printed.' },
      { t: 'We print', d: 'We’ll let you know when it’s ready. Pick it up in Davtashen.' },
    ],
  },
  visit: {
    slug: 'Visit',
    title: 'Come and see us',
    city: 'Yerevan',
    address: 'Davtashen, 3rd block, 12/6',
    directions: 'The entrance is below the building, a few steps down. Look for the “XEROX · SCAN · PRINT” sign.',
    hours: 'Opening hours',
    schedule: [['Mon–Fri:', '10:00–19:00'], ['Sat:', '10:00–13:00'], ['Sun:', 'closed']] as [string, string][],
    quick: 'Walk-in services',
    yandex: 'Yandex Maps',
    google: 'Google Maps',
    reviews: 'Read reviews',
    ratingNote: (n: number) => `${n} ratings on Yandex Maps`,
  },
  cta: {
    title: ['Message us.', 'We’ll put the rest on paper.'],
    text: 'Send your file or describe your idea, and we’ll reply with the details.',
  },
  product: {
    slug: 'Products',
    ask: 'Ask on WhatsApp',
    specsTitle: 'Specifications',
    ticket: 'Job ticket',
    labels: { format: 'Format', print: 'Print', finish: 'Finishing', options: 'Options', material: 'Material' },
    qty: ['Quantity & timing', 'Confirmed for each order'],
    specNote: 'Final details are agreed before anything is printed.',
    usesTitle: 'Good for',
    sample: 'Pictured: sample design',
    other: 'More products',
    metaTitle: (n: string) => `${n} in Yerevan — PrintPlace`,
  },
  productsPage: {
    metaTitle: 'Products — PrintPlace, print studio in Yerevan',
    quickTitle: 'Also: quick walk-in services',
  },
  contactPage: {
    metaTitle: 'Contact — PrintPlace, Davtashen, Yerevan',
    metaDescription: 'PrintPlace phones, WhatsApp, Instagram and address: Davtashen 3rd block, 12/6, Yerevan.',
    slug: 'Contact',
    title: ['Message, call', 'or drop by'],
    text: 'WhatsApp is the fastest way: send your file or tell us what you need.',
  },
  notFound: { title: 'Page not found', text: 'The link may have changed.', back: 'Home page' },
  footer: {
    tagline: 'Print studio in Yerevan',
    follow: 'Follow',
    contact: 'Contact',
    explore: 'On this site',
  },
};

export const ui: Record<Locale, Dict> = { hy, ru, en };
export type UI = Dict;
