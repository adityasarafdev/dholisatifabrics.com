# dholisatifabrics.com

Website for Shree Dholi Sati Fabrics, Patna. Built with Next.js (App Router).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Adding a product

1. Put a square photo (1000 x 1000 JPG) in `public/products/<slug>.jpg`.
2. Add the full product entry to `src/data/products.ts`. This creates the product page, the sitemap entry and the quote form option.
3. Add a card for it to `productCategories` in `src/app/page.tsx`, and add its slug to one of the `productSegments` on the same page. The build fails if a product is not in a segment.

## Customer reviews

Reviews live in `src/data/reviews.ts`. Copy them word for word from the Google Maps listing and set the overall star rating there. The homepage shows three reviews at a time and rotates through the rest.

## Quote form email

The quote form sends mail through Gmail. Set these environment variables:

- `GMAIL_USER`: the Gmail address the site sends from
- `GMAIL_APP_PASSWORD`: an app password for that account
- `QUOTE_TO_EMAIL`: the inbox that receives enquiries (defaults to dholisatifabrics89@gmail.com)

Without them, enquiries are printed to the console in development.
