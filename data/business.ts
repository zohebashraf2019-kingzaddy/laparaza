/** Everything about the restaurant that may change lives here. */
export const business = {
  name: "La Parada Café + Bar",
  established: 2006,
  phone: "(775) 786-6359",
  phoneHref: "tel:+17757866359",
  street: "301 Kietzke Lane",
  city: "Reno",
  region: "NV",
  postalCode: "89502",
  timeZone: "America/Los_Angeles",
  /** Minutes-free 24h clock. Days: 0 = Sunday … 6 = Saturday. null = closed. */
  hours: {
    0: [8, 14],
    1: null,
    2: [8, 14],
    3: [8, 14],
    4: [8, 14],
    5: [8, 14],
    6: [8, 14],
  } as Record<number, [number, number] | null>,
  links: {
    doordash: "https://www.doordash.com/store/la-parada-cafe---301-kietzke-ln-reno-36118331/",
    directions:
      "https://www.google.com/maps/search/?api=1&query=La+Parada+Cafe+301+Kietzke+Lane+Reno+NV",
    mapEmbed:
      "https://www.google.com/maps?q=La+Parada+Cafe+301+Kietzke+Lane+Reno+NV+89502&output=embed",
    google: "https://share.google/owLdjJSEpT8FZqZwk",
    instagram: "https://www.instagram.com/la_paradacafe/",
    facebook: "https://www.facebook.com/laparadarestaurantreno/",
    yelp: "https://www.yelp.com/biz/la-parada-restaurant-reno-2",
  },
  instagramHandle: "@la_paradacafe",
};

/**
 * Site-wide banner and seasonal promotion. Flip `enabled` to show or hide them;
 * no layout changes needed.
 */
export const announcements = {
  holidayBanner: {
    enabled: false,
    en: "We are closed for the holiday. See you when we reopen.",
    es: "Cerramos por el día festivo. Nos vemos cuando volvamos a abrir.",
  },
  promotion: {
    enabled: false,
    image: "/images/waffle-tower.webp",
    title: { en: "Promotion title", es: "Título de la promoción" },
    body: { en: "What it is and when it ends.", es: "Qué es y cuándo termina." },
  },
};
