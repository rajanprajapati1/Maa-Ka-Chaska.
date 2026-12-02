This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Maa Ka Chaska storefront

- `src/app` contains routes and files specific to each page. `src/app/(legacy)`
  groups the old routes that redirect to current pages.
- `src/components/storefront` contains shared storefront components.
  `src/components/ui` contains the shadcn components.
- `src/lib/storefront` contains menu data, cart logic, business settings, and
  metadata helpers. `src/styles` contains site-wide CSS.

The homepage, food menu and order page currently use a sample menu. Replace the
dish names, descriptions and INR prices in `src/lib/storefront/data.js`, add the
approved customer reviews there (each with `id`, `author` and `quote`), and
replace the illustrative files in `public/storefront` with the approved photos.

Configure the confirmed public business details in `.env.local` for development
and in the hosting environment for launch.

| Variable | Value |
| --- | --- |
| `STOREFRONT_WHATSAPP` | WhatsApp number including the country code, for example the India prefix `91` followed by the ten-digit number |
| `STOREFRONT_PHONE` | Public phone number with country code |
| `STOREFRONT_OUTLET_ADDRESS` | Complete outlet address used in Google Maps |
| `STOREFRONT_OUTLET_HOURS` | Public opening hours |
| `STOREFRONT_INSTAGRAM` | Full HTTPS profile URL |
| `STOREFRONT_FACEBOOK` | Full HTTPS page URL |

Set `STOREFRONT_SITE_URL` to the public site origin for launch (for example,
`https://example.com`). It supplies the canonical URLs, social previews, and
`/sitemap.xml` referenced by `/robots.txt`. Local development defaults to
`http://localhost:3000`.
