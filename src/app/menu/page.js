import { FoodCatalog } from "@/components/storefront/food-catalog";
import { StorefrontIntro } from "@/components/storefront/page-intro";
import { previewNotice } from "@/lib/storefront/data";
import { pageMetadata } from "@/lib/storefront/seo";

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
