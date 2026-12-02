import Link from "next/link";
import { StorefrontIntro } from "@/components/storefront/page-intro";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { business } from "@/lib/storefront/business";
import { pageMetadata } from "@/lib/storefront/seo";

export const metadata = pageMetadata({
  path: "/outlet",
  title: "Outlet",
  description:
    "Find Maa Ka Chaska’s outlet address, opening hours, and directions.",
});

export default function OutletPage() {
  const address = business.address && encodeURIComponent(business.address);
  return (
    <main className="wrap storefront-page">
      <StorefrontIntro title="Visit Maa Ka Chaska" hindi="हमारा आउटलेट" />
      <div className="storefront-outlet-grid">
        <Card className="storefront-panel">
          <h2>Outlet details</h2>
          <dl className="outlet-details">
            <dt>Address</dt>
            <dd>{business.address ?? "Address will be announced."}</dd>
            <dt>Opening hours</dt>
            <dd>{business.hours ?? "Opening hours will be announced."}</dd>
          </dl>
          {address && (
            <Button
              variant="outline"
              render={
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                </a>
              }
            />
          )}
        </Card>
        {address && (
          <iframe
            className="outlet-map"
            title="Maa Ka Chaska on Google Maps"
            src={`https://maps.google.com/maps?q=${address}&output=embed`}
            referrerPolicy="strict-origin-when-cross-origin"
            loading="lazy"
            allowFullScreen
          />
        )}
      </div>
      <div id="contact" className="storefront-actions">
        <Button variant="outline" render={<Link href="/contact" />}>
          Contact the kitchen
        </Button>
      </div>
    </main>
  );
}
