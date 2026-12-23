# La Parada Café + Bar

Bilingual (English and Spanish) website for La Parada Café + Bar, 301 Kietzke Lane, Reno. Built by Nexora Digital LLC with Next.js, React, TypeScript, Tailwind CSS and Motion.

## Run it

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deploy on Vercel

1. In Vercel, choose Add New > Project and import this repository. The default settings are correct.
2. Add the variables from `.env.example` under Settings > Environment Variables, then redeploy.
3. At launch, connect the domain and set `NEXT_PUBLIC_SITE_URL` to it (for example `https://restaurantlaparada.com`).
   Until that variable is set, the site tells search engines not to list it, so the preview does not compete with the current website.

The contact and catering forms need all three email variables. Until then, visitors who submit see a clear message asking them to call.

## Change content

| What | Where |
| --- | --- |
| Dishes, prices, availability, photos | `data/menu.ts` |
| Drinks (add `price` when known) | `data/drinks.ts` |
| Hours, phone, links, holiday banner, seasonal promotion | `data/business.ts` |
| Google review excerpts | `data/reviews.ts` |
| Gallery | `data/gallery.ts` |
| All other text | `messages/en.json` and `messages/es.json` |

To hide a sold-out dish's add button, set `available: false` on it.

Logo files are in `public/branding`: primary (transparent PNG and WebP), sombrero mark, one-color cream and espresso versions, and a 512 px icon.

## Owner approval checklist

- [ ] Hours: Tuesday to Sunday, 8 AM to 2 PM (from Instagram and their reels)
- [ ] Holiday closures and dates
- [ ] All 71 dishes, descriptions and prices
- [ ] Dish photos match the dish, especially Azteca Breakfast, Molcajete de Mar y Tierra, Camarones Cocktail and Mangonada Tequila
- [ ] Better photos for Azteca Breakfast, the molcajete and the painted plates (current ones are video stills)
- [ ] Gold sombrero logo or the pancake logo used on Instagram
- [ ] English and Spanish text
- [ ] Drink prices; whether to list Micheladas and Horchata
- [ ] Kids' menu and prices; happy hour
- [ ] Catering, buffet, private events and curbside are all currently offered
- [ ] Permission from people shown, and from the customer who filmed the outside wall
- [ ] Inbox for form messages
- [ ] Google review link opens the right listing
- [ ] Domain and DNS access
- [ ] Analytics, if wanted
- [ ] Final launch approval
