# Maison Jumanmode

Website for handmade beaded bags and bridal couture. Built with React and Vite, with plain CSS in `src/index.css`.

Website: https://oussamakhaba1999-svg.github.io/maison-jumanmode/

## Development

Install Node.js 22, run `npm ci`, then `npm run dev`. Build with `npm run build`.

## Hosting

GitHub Pages deploys automatically from `main` using `.github/workflows/pages.yml`. Links use hash navigation, so refreshes work on GitHub Pages and on a future custom domain.

## Where things are

- `src/data/products.js`: bags with a price (name, price, stock, photo)
- `src/data/atelier.js`: bags without a price, and the four colour themes of the home page
- `src/data/bridal.js`: bridal text
- `src/constants/links.js`: WhatsApp number and social links
- `src/components/HangingBag.jsx`: the swinging bag
- `src/components/BeadByBead.jsx`: the bag that builds itself on scroll
- `src/components/PearlCurtain.jsx`: the pearl curtain that opens on the two bridal dresses

Each photo is used once per page. Animations switch off for visitors who ask their device for reduced motion.

## Orders

The order and contact forms open WhatsApp with the message already written. No payment is taken on the site.
