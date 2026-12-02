import Image from "next/image";
import Link from "next/link";
import { FAQ } from "@/components/storefront/faq";
import { FoodCatalog } from "@/components/storefront/food-catalog";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import { faqs, previewNotice, reviews } from "@/lib/storefront/data";
import { pageMetadata } from "@/lib/storefront/seo";

export const metadata = pageMetadata({
  title: "Homestyle Indian Food",
  description:
    "Explore Maa Ka Chaska’s homestyle Indian dishes, prepare an order on WhatsApp, and find outlet details.",
  path: "/",
});

const flavours = [
  "घर की थाली",
  "दाल तड़का",
  "पनीर मखनी",
  "जीरा चावल",
  "गुलाब जामुन",
];

export default function Home() {
  return (
    <main>
      <section
        className="hero shell storefront-hero"
        aria-labelledby="home-title"
      >
        <Image
          className="hero-background"
          src="/storefront/thali-hero.webp"
          alt=""
          fill
          preload
          sizes="(max-width: 1520px) 100vw, 1440px"
        />
        <div className="hero-content">
          <p className="eyebrow">Homestyle Indian food</p>
          <h1 id="home-title" lang="hi">
            घर का स्वाद।
            <br />
            माँ के हाथ का प्यार।
          </h1>
          <p>
            Dal with a fragrant tadka, comforting thalis, and the familiar
            flavours of an Indian home kitchen.
          </p>
          <div className="hero-actions">
            <div className="hero-buttons">
              <Button render={<Link href="/menu" />}>Explore menu</Button>
              <Button variant="glass" render={<Link href="/order" />}>
                Order online
              </Button>
            </div>
          </div>
        </div>
        <Marquee
          className="hero-partners storefront-marquee"
          label="dish names"
        >
          {flavours.map((flavour) => (
            <span key={flavour} lang="hi">
              {flavour}
            </span>
          ))}
        </Marquee>
      </section>

      <section className="wrap storefront-section storefront-about" id="about">
        <div>
          <p className="eyebrow" lang="hi">
            हमारी कहानी
          </p>
          <h2>Food that feels like home</h2>
        </div>
        <div>
          <p>
            Maa Ka Chaska began with a familiar thought: sometimes all you want
            is the food you grew up with. We’re starting with a cloud kitchen
            and building towards a place where you can come by for those same
            homestyle flavours.
          </p>
          <div className="storefront-actions">
            <Button variant="outline" render={<Link href="/our-story" />}>
              Read our story
            </Button>
          </div>
        </div>
      </section>

      <section className="wrap storefront-section" id="featured">
        <div className="section-row">
          <div>
            <p className="eyebrow" lang="hi">
              हमारी रसोई से
            </p>
            <h2>From our kitchen</h2>
          </div>
          <Button variant="outline" render={<Link href="/menu" />}>
            Full menu
          </Button>
        </div>
        <p className="storefront-note">{previewNotice}</p>
        <FoodCatalog featured />
      </section>

      <section className="location-banner wrap storefront-visit">
        <p className="eyebrow" lang="hi">
          हमारा आउटलेट
        </p>
        <h2>Come visit us</h2>
        <p>Find the outlet, opening hours, and ways to reach our kitchen.</p>
        <Button render={<Link href="/outlet" />}>View outlet details</Button>
      </section>

      <section className="wrap storefront-section storefront-home-help">
        <div id="reviews">
          <p className="eyebrow" lang="hi">
            आपकी राय
          </p>
          <h2>Customer reviews</h2>
          {reviews.length > 0 ? (
            <div className="storefront-reviews">
              {reviews.map(({ id, author, quote }) => (
                <figure className="storefront-panel" key={id}>
                  <blockquote>{quote}</blockquote>
                  <figcaption>{author}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="storefront-note">
              Customer reviews will appear here once available.
            </p>
          )}
        </div>
        <div id="faq">
          <p className="eyebrow" lang="hi">
            अक्सर पूछे जाने वाले सवाल
          </p>
          <h2>Frequently asked questions</h2>
          <FAQ items={faqs} />
          <div className="storefront-actions">
            <Button variant="outline" render={<Link href="/faq" />}>
              See all FAQs
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
