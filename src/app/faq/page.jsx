import Link from "next/link";
import { FAQ } from "@/components/storefront/faq";
import { StorefrontIntro } from "@/components/storefront/page-intro";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/storefront/data";
import { pageMetadata } from "@/lib/storefront/seo";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Find answers about Maa Ka Chaska’s WhatsApp ordering, pickup, outlet visits, allergens and order confirmation.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <main className="wrap storefront-page storefront-reading">
      <StorefrontIntro
        title="Frequently asked questions"
        hindi="अक्सर पूछे जाने वाले सवाल"
      />
      <FAQ items={faqs} className="faq-list faq-page-answers" />

      <div className="storefront-actions">
        <Button render={<Link href="/contact" />}>Contact the kitchen</Button>
        <Button variant="outline" render={<Link href="/policies/ordering" />}>
          Read the ordering policy
        </Button>
      </div>
    </main>
  );
}
