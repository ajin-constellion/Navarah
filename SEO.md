# Navarah Food Products: SEO and content plan

This document records the keyword research, page mapping and technical SEO work added to the site. It is written for the Navarah kitchen and whoever maintains the website.

## 1. What was added

- Longer, product-specific copy for all 19 product pages, including texture, ingredients, serving ideas, storage, allergen notes, alternate names and related products.
- Two keyword-focused collection pages: `/kerala-sweets-savouries` and `/kerala-whole-spices`.
- Four practical guides under `/guides`, plus a `/guides` hub:
  - `/guides/kerala-sweets-guide`
  - `/guides/kerala-tea-time-snacks`
  - `/guides/kerala-whole-spices`
  - `/guides/kerala-festive-gifting`
- Expanded About, Contact, FAQ and Shop pages with local and category context.
- Unique titles, meta descriptions, H1s, breadcrumbs and structured data for every page.
- Pre-rendered static HTML for every route at build time, so crawlers see the content without waiting for JavaScript.
- `sitemap.xml`, `robots.txt` with sitemap reference, canonical URLs and Open Graph/Twitter tags.
- Internal links between products, collections, guides and ordering pages.

## 2. Keyword research

Keywords below were chosen from Google Autocomplete suggestions for India/English and from the products Navarah actually makes. Search volume was not available locally, so no volume numbers are claimed. Validate performance in Google Search Console after launch.

Examples of Google Autocomplete suggestions used:

- `kerala sweets`, `kerala sweets list`, `kerala sweets online`, `kerala sweets gift box`
- `kerala snacks online`, `kerala traditional snacks`, `kerala tea time snacks`
- `kerala murukku`, `kerala murukku online`, `sharkara varatti online`
- `kappalandi mittayi`, `kadalai mittai`, `peanut jaggery balls`
- `onam sweets`, `vishu sweets`, `diwali sweets gift ideas`
- `kerala snacks online wholesale`, `kerala sweets wholesale`
- `idukki spices`, `idukki spices online`, `kerala spices online`, `whole spices kerala`
- `green cardamom online`, `black pepper idukki`, `cloves online`, `cumin seeds online`

### Keyword map

| Target page | Primary keyword | Supporting and long-tail keywords | Intent |
|---|---|---|---|
| `/` | Kerala sweets | Kerala savouries, Kerala whole spices, Thodupuzha, Idukki | Brand and category discovery |
| `/shop-all` | Kerala sweets online | Kerala snacks online, Kerala spices online, Navarah products | Commercial browsing |
| `/kerala-sweets-savouries` | Kerala sweets and savouries | traditional Kerala sweets, Kerala snacks, jaggery sweets, Kerala sugar sweets | Category browsing |
| `/kerala-whole-spices` | Whole spices Kerala | Kerala spices, cardamom, black pepper, cloves, cumin, Idukki spices | Category browsing |
| `/guides/kerala-sweets-guide` | Kerala sweets guide | Kerala sweets list, jaggery sweets, kappalandi mittayi, kadalai mittai, Kerala mittayi | Informational |
| `/guides/kerala-tea-time-snacks` | Kerala tea time snacks | Kerala murukku, Kerala sev, tea-time snacks, murukku online, tea snacks Kerala | Informational |
| `/guides/kerala-whole-spices` | Kerala whole spices | how to store whole spices, cardamom uses, black pepper uses, cloves uses, cumin tempering | Informational |
| `/guides/kerala-festive-gifting` | Kerala sweets gift box | Onam sweets, Vishu sweets, Diwali sweets Kerala, bulk Kerala sweets, Kerala snacks wholesale, corporate gifting Kerala | Commercial investigation |
| `/product/jaggery-chips-with-cashews` | Jaggery chips with cashews | jaggery chips, jaggery coated chips, Kerala jaggery sweet | Product |
| `/product/rainbow-sugar-balls` | Rainbow sugar balls | colourful sugar balls, sugar balls candy, Kerala mittayi | Product |
| `/product/groundnut-jaggery-balls` | Groundnut jaggery balls | kappalandi mittayi, kadalai mittai, peanut jaggery balls | Product |
| `/product/maroon-glazed-chips` | Maroon glazed chips | glazed sweet chips, Kerala sweet snack | Product |
| `/product/red-groundnut-balls` | Red groundnut balls | peanut sweet snack, sugar coated peanuts | Product |
| `/product/yellow-orange-sweet-pieces` | Yellow and orange sweet pieces | colourful sugar sweets, Kerala festive sweets | Product |
| `/product/red-white-sugar-nests` | Red and white sugar nests | sugar nests, festive Kerala sweets, gift box sweets | Product |
| `/product/dark-millet-balls` | Dark millet balls | millet sweets, traditional Kerala sweet | Product |
| `/product/orange-jaggery-balls` | Orange jaggery balls | Kerala jaggery sweets, jaggery balls | Product |
| `/product/yellow-sev-with-nuts` | Yellow sev with nuts | sev namkeen, Kerala savoury snack, tea-time sev | Product |
| `/product/reddish-brown-peanut-clusters` | Reddish brown peanut clusters | peanut clusters, roasted peanut candy, Kerala peanut sweet | Product |
| `/product/orange-sev` | Orange sev | Kerala sev, crispy sev, sev snack | Product |
| `/product/golden-ring-murukku` | Golden ring murukku | Kerala murukku, ring murukku, chakli | Product |
| `/product/pink-sugar-squares` | Pink sugar squares | sugar squares candy, colourful Kerala sweets | Product |
| `/product/colourful-sugar-pieces` | Colourful sugar pieces | sugar pieces candy, Kerala sugar sweets | Product |
| `/product/cardamom` | Cardamom | green cardamom, elaichi, elakkaya, whole cardamom Kerala | Product |
| `/product/black-pepper` | Black pepper | whole black pepper, Malabar black pepper, kali mirch, kurumulaku | Product |
| `/product/cloves` | Cloves | whole cloves, laung, grambu, Kerala cloves | Product |
| `/product/cumin` | Cumin seeds | whole cumin, jeera, jeerakam | Product |
| `/about` | Navarah Food Products | Kerala sweets Thodupuzha, Idukki sweets, small-batch Kerala kitchen | Brand trust |
| `/contact` | Contact Navarah Food Products | order Kerala sweets on Instagram, bulk Kerala sweets Thodupuzha | Local and conversion |
| `/faq` | Navarah FAQ | Kerala sweets delivery, storage, allergens, festive boxes | Support |

### Local keywords

These have lower search volume but are high-intent and should be supported through the About/Contact pages, Google Business Profile and Instagram:

- Kerala sweets Thodupuzha
- snacks shop Thodupuzha
- Idukki sweets
- spices Thodupuzha
- Kerala snacks Idukki

## 3. Content rules followed

- Only facts visible on the site or visible in the product photos were used. No invented prices, weights, shelf life, preservatives, organic certification, awards, delivery times or health claims.
- Orders are always described as confirmed through Instagram (@navarahthodupuzha).
- Product pages describe texture, taste, serving and storage in plain language instead of repeating the same template paragraph.
- The guides answer real questions (how to serve, store, gift or cook with the products) and link to the relevant products and collections.
- Writing avoids em dashes, inflated adjectives and common AI filler phrases. Indian English spellings are used.

## 4. Structured data

| Page type | Schema |
|---|---|
| Home | `WebSite`, `Organization` |
| Products | `ItemPage`, `Product`, `BreadcrumbList` |
| Collections and guides hub | `CollectionPage` with `ItemList`, `BreadcrumbList` |
| Guides | `Article`, `BreadcrumbList` |
| About / Contact | `AboutPage` / `ContactPage` with `Organization`, `BreadcrumbList` |
| FAQ | `FAQPage`, `BreadcrumbList` |

Notes:

- Product schema has no `offers` or `aggregateRating` because prices and reviews are not published on the site. Add them only when real price and review data is available.
- `FAQPage` is kept as accurate semantic markup for the visible FAQ. Google retired FAQ rich results in May 2026, so it is not expected to produce an FAQ snippet.
- Dates in Article schema match the visible "Updated" line on guide pages.

## 5. Build and deployment

The site is a Vite + React single-page app. `npm run build` now runs Vite and then `prerender.mjs`, which writes:

- `dist/index.html` and `dist/<route>/index.html` for every indexable route
- `dist/404.html`
- `dist/sitemap.xml`
- `dist/robots.txt`

The prerender script, canonical URLs, Open Graph URLs and sitemap use a site origin. Set it to the real domain before deploying:

```bash
SITE_URL=https://your-real-domain.com npm run build
```

If no `SITE_URL` is set, the build falls back to `https://navarahfoodproducts.com`. Make sure your host serves `/route/index.html` for directory URLs and uses `404.html` for unknown paths. Netlify, Vercel, Cloudflare Pages and GitHub Pages do this by default.

Run `npm run check` to verify:

- every route renders with an H1 and without a 404 message
- titles are at most 70 characters and descriptions are 70 to 170 characters
- titles and descriptions are unique
- every route has schema
- internal links point to known routes or existing public assets
- no em dashes appear in rendered content

## 6. After launch

1. Set `SITE_URL` and rebuild.
2. Verify the domain in Google Search Console (and Bing Webmaster Tools).
3. Submit `https://your-domain.com/sitemap.xml`.
4. Check that every prerendered URL returns 200 and a self-referencing canonical.
5. Add the website link to the Instagram bio and Google Business Profile.
6. Create or update a Google Business Profile for Navarah Food Products in Thodupuzha with the same name, location and Instagram link.
7. After 4 to 6 weeks, review Search Console queries for pages sitting in positions 8 to 20 and strengthen those pages first.
8. Add real product prices, pack sizes and reviews when available, then extend Product schema with `offers` and `aggregateRating`.
9. Earn local citations and links from food directories, local news or business listings.

Search Console validation and ranking outcomes depend on Google and cannot be guaranteed by code changes alone.
