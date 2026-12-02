import { Message01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { StorefrontIntro } from "@/components/storefront/page-intro";
import { Card } from "@/components/ui/card";
import { business } from "@/lib/storefront/business";
import { whatsappUrl } from "@/lib/storefront/data";
import { pageMetadata } from "@/lib/storefront/seo";
import { ContactForm } from "./contact-form";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact the Kitchen",
  description: "Contact Maa Ka Chaska about the menu, pickup, or an order.",
});

export default function ContactPage() {
  const whatsapp = whatsappUrl(
    business.whatsapp,
    "Namaste Maa Ka Chaska! I have a question.",
  );

  return (
    <main className="wrap storefront-page">
      <StorefrontIntro title="Contact the kitchen" hindi="हमसे बात करें" />
      <Card
        render={<section />}
        className="contact-card"
        aria-labelledby="contact-title"
      >
        <div className="contact-card-intro">
          <span className="contact-card-icon" aria-hidden="true">
            <HugeiconsIcon icon={Message01Icon} size={23} />
          </span>
          <h2 id="contact-title">Send an enquiry</h2>
          <p>Ask about the menu, pickup, or an order.</p>
          <div className="storefront-contact-links">
            {business.phone && (
              <a href={`tel:${business.phone.replace(/[^+\d]/g, "")}`}>
                {business.phone}
              </a>
            )}
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            )}
            {business.instagram && (
              <a
                href={business.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            )}
            {business.facebook && (
              <a
                href={business.facebook}
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            )}
          </div>
          <p className="contact-card-note">
            {whatsapp
              ? "Your message opens in WhatsApp for you to send."
              : "WhatsApp details are coming soon. You can prepare and copy your enquiry here."}
          </p>
        </div>
        <ContactForm whatsapp={business.whatsapp} />
      </Card>
    </main>
  );
}
