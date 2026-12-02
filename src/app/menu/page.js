import { previewNotice } from "../storefront-data";
import { FoodCatalog } from "../storefront-interactions";

import { pageMetadata } from "../storefront-seo";
import { StorefrontIntro } from "../ui";

export const metadata = pageMetadata({
  path: "/menu",
  title: "Food Menu",
  description:
    "Explore Maa Ka Chaska’s homestyle Indian dishes, thalis and sweets.",
});

export default async function MenuPage({ searchParams }) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.slice(0, 100) : "";
  return (
    <main className="wrap storefront-page">
      <StorefrontIntro title="Food Menu" hindi="हमारा मेनू">
        {previewNotice}
      </StorefrontIntro>
      <FoodCatalog key={query} initialQuery={query} />
    </main>
  );
}
