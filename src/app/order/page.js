import { StorefrontIntro } from "@/components/storefront/page-intro";
import { business } from "@/lib/storefront/business";
import { pageMetadata } from "@/lib/storefront/seo";
import { OrderReview } from "./order-review";

export const metadata = pageMetadata({
  path: "/order",
  title: "Order Online",
  description:
    "Review your dishes and prepare a Maa Ka Chaska order for WhatsApp.",
});

export default function OrderPage() {
  return (
    <main className="wrap storefront-page storefront-order">
      <StorefrontIntro title="Review your order" hindi="आपका ऑर्डर">
        Check your dishes and quantities before sending your request.
      </StorefrontIntro>
      <OrderReview whatsapp={business.whatsapp} />
    </main>
  );
}
