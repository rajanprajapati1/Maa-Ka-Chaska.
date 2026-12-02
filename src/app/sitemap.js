import { siteOrigin, siteUrl } from "@/lib/storefront/seo";

const pages = [
  "/",
  "/menu",
  "/our-story",
  "/order",
  "/outlet",
  "/contact",
  "/faq",
  "/policies/privacy",
  "/policies/terms",
  "/policies/ordering",
];

export default function sitemap() {
  return siteOrigin ? pages.map((path) => ({ url: siteUrl(path) })) : [];
}
