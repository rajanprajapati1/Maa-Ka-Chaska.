import Link from "next/link";
import { StorefrontIntro } from "@/components/storefront/page-intro";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="wrap storefront-page storefront-reading">
      <StorefrontIntro title="Page not found" hindi="पेज नहीं मिला">
        Head to the menu or return to the home page.
      </StorefrontIntro>
      <div className="storefront-actions">
        <Button render={<Link href="/menu" />}>Browse the menu</Button>
        <Button variant="outline" render={<Link href="/" />}>
          Back to home
        </Button>
      </div>
    </main>
  );
}
