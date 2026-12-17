# LIV Coffee Shop website

> **Unofficial proposal.** Not affiliated with or endorsed by LIV Coffee Shop. The name, brand and Instagram posts belong to their owners.

Every push to `main` publishes a static demo on GitHub Pages (`.github/workflows/demo.yml`): labelled as unofficial, hidden from search engines, without the contact form or live Google data. The full site needs a Node.js host such as Vercel.

Website for LIV Coffee Shop, 44 boulevard Henri IV, 75004 Paris. French, English and Arabic (right to left).

Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP, Motion, Lenis, React Three Fiber.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-check and production build
npm start        # serve the production build
```

The site runs without any key. Copy `.env.example` to `.env.local` to switch on the optional services.

## Pages

`/fr`, `/en` and `/ar`, each with: home, `/menu`, `/about`, `/gallery`, `/visit`. `/` redirects to the visitor's language.

## Where to change things

| What | File |
|---|---|
| Address, hours, phone, WhatsApp, email, Instagram posts | `src/lib/site.ts` |
| Menu, prices, translations of product names | `src/lib/menu.ts` |
| All texts, three languages | `src/lib/i18n.ts` |
| Colours, layout | `src/app/globals.css` |

Set the phone number with `NEXT_PUBLIC_PHONE`, once the café has confirmed it. `whatsapp` and `email` are `null` because the café does not publish them. Fill them in and the buttons appear.

## Adding the café's photos

Put JPG, PNG, WebP or AVIF files in `public/images/` and rebuild. They are resized and converted automatically.

| Folder | Where the photos appear |
|---|---|
| `hero`, `interior` | Home story picture, About page, gallery |
| `drinks` | About page, gallery |
| `exterior`, `desserts`, `gallery` | Gallery |
| `instagram-clean` | Photos from the café's Instagram posts: home, About page, gallery. Captions: `gallery.photos` in `i18n.ts` |
| `menu` | Menu. Name the file after the product id in `menu.ts`, e.g. `ube-latte.jpg` |

As soon as the gallery has one photo, the illustrations there disappear. The file name is used as the caption, so name files clearly. Only add photos you own or may reuse: photos on Google Maps belong to the people who took them. Put the official logo (SVG or PNG, dark on transparent) in `logo` and the header shows it instead of the text name.

## Optional services

**Google Places API (New)**: live rating, up to 5 reviews and up to 10 photos, with the authors credited.
1. In Google Cloud Console, create a project with billing and enable *Places API (New)*.
2. Create an API key, restrict it to that API, and set a daily quota. Calls are billed by Google.
3. Set `GOOGLE_PLACES_API_KEY`.

The key stays on the server. Google does not allow reviews and photos to be stored, so nothing is cached. Without a key, the site shows the rating recorded on 17 December 2026 with its date (`site.google` in `site.ts`).

**Contact form (Resend)**: set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`. Until then the form says it is not connected and sends visitors to Instagram. It never claims a message was sent when it was not.

Rebuild after changing any variable.

## Deploy on Vercel

1. Push this folder to a Git repository and import it at vercel.com/new. No settings to change.
2. Add the environment variables. `NEXT_PUBLIC_SITE_URL` is required: it must be the final address, e.g. `https://www.example.fr`.
3. Deploy, then add the domain under Settings > Domains.
4. Submit `https://your-domain/sitemap.xml` in Google Search Console.

Request limits on the form and API routes are per server instance. For a hard limit, add a Vercel Firewall rule.

## Before going live

- [ ] The café agrees to the site and to the use of its name and Instagram posts.
- [ ] The owner checks the menu, prices, hours and allergen information.
- [ ] Legal notice (*mentions légales*) and privacy policy added: required in France, and they need the company's legal details.
- [ ] Native speaker review of the Arabic.

## Where the information comes from

Read on 17 December 2026. Google Maps listing: name, address, coordinates, hours, services, 81 menu items with prices, rating, review topics. Verified Instagram account @liv.coffeeshop: introduction, Golden Cup 2027 plaque, posts. The description of the room is based on the photos published there. Story, tagline and crane emblem: Studio Impulso, who designed the identity. Opening month: specialtycoffee.paris. Company: LIV SPECIALTY COFFEE, SIREN 931926588, French company register.

Instagram and Google Maps load only after the visitor clicks, because both may set cookies.
