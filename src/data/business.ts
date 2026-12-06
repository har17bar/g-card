/**
 * Single source of truth for business facts.
 * VERIFIED = confirmed from a public source (see docs/DISCOVERY.md, 2026-12-06).
 * TODO(owner) = must be supplied/confirmed by the business owner before launch.
 */
export const business = {
  name: 'PrintPlace',
  domain: 'https://printplace.am',

  // VERIFIED: Yandex Maps listing + shop banner
  phones: [
    { display: '+374 94 66 96 90', tel: '+37494669690' },
    { display: '+374 43 66 96 90', tel: '+37443669690' },
  ],
  // VERIFIED: Yandex Maps links WhatsApp to the 043 number. TODO(owner): confirm.
  whatsapp: '37443669690',

  instagram: 'https://www.instagram.com/printplace.am/',
  yandexMaps: 'https://yandex.com/maps/org/printplace/142896517328/',
  yandexReviews: 'https://yandex.com/maps/org/printplace/142896517328/reviews/',
  googleMaps:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('PrintPlace, Davtashen 3rd block 12/6, Yerevan'),

  // VERIFIED: Yandex Maps, 2026-12-06. Update manually; always show with date.
  rating: { value: '5.0', count: 19, source: 'Yandex Maps', checked: '2026-12' },

  // Opening hours, provided by the owner (2026-12-07). Sunday: closed.
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '19:00' },
    { days: ['Saturday'], opens: '10:00', closes: '13:00' },
  ],
  // TODO(owner): business email not published anywhere yet.
  email: null as null | string,
} as const;

export const waLink = (text?: string) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
