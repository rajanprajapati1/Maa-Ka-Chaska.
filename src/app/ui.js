import {
  ArrowRight02Icon,
  Calendar03Icon,
  ChefHatIcon,
  RulerIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FooterIllustration } from "./footer-illustration";
import {
  cityImagePath,
  locationHref,
  markets,
  placeName,
  regions,
} from "./kitchens";
import { PhotoCredits } from "./photo-credits";

export function Wordmark({ className = "" }) {
  return (
    <Link
      href="/"
      className={`wordmark ${className}`}
      aria-label="Maa Ka Chaska home"
    >
      Maa Ka Chaska.
    </Link>
  );
}

function CityPhoto({ market }) {
  return (
    <div className="listing-image">
      <Image
        src={cityImagePath(market.id)}
        alt={market.photoAlt}
        fill
        sizes="(max-width: 620px) 50vw, 25vw"
      />
    </div>
  );
}

export function KitchenCard({ kitchen }) {
  return (
    <Card className="listing" render={<Link href={kitchen.path} />}>
      <CityPhoto market={kitchen} />
      <CardContent className="listing-copy">
        <h3>{kitchen.name}</h3>
        <p>{placeName(kitchen)}</p>
        <div className="listing-meta">
          <span className="listing-area">
            <HugeiconsIcon icon={RulerIcon} size={14} aria-hidden="true" />
            Kitchen enquiry
          </span>
          <Badge className="status demand">Sample</Badge>
        </div>
      </CardContent>
    </Card>
  );
}

export function MetroCard({ cityId }) {
  const market = markets.find(({ id }) => id === cityId);
  return (
    <Card
      className="listing metro"
      render={<Link href={locationHref(market.city)} />}
    >
      <CityPhoto market={market} />
      <CardContent className="listing-copy">
        <h3>{market.city}</h3>
        <p>{market.state} · Explore kitchens</p>
      </CardContent>
    </Card>
  );
}

export function StorefrontIntro({ title, hindi, children }) {
  return (
    <header className="storefront-intro">
      {hindi && (
        <Badge className="storefront-kicker" lang="hi">
          {hindi}
        </Badge>
      )}
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </header>
  );
}

export function FAQ({ items, className = "faq-list" }) {
  return (
    <Accordion className={className}>
      {items.map(([question, answer]) => (
        <AccordionItem key={question} value={question}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent keepMounted>
            <p>{answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function LocationBanner({ home = false }) {
  return (
    <section className="location-banner">
      {home && (
        <div className="banner-art" aria-hidden="true">
          <Image src={cityImagePath("pune")} alt="" width={157} height={75} />
          <Image src={cityImagePath("surat")} alt="" width={309} height={134} />
          <Image src={cityImagePath("mumbai")} alt="" width={253} height={61} />
        </div>
      )}
      <div className="banner-copy">
        <h2>
          {home ? (
            <>
              Fully built kitchens.
              <br />
              Ready when you are.
            </>
          ) : (
            <>
              Ready to go kitchens
              <br />
              available everywhere.
            </>
          )}
        </h2>
        <p>
          {home
            ? "Start cooking for real — launch your brand in weeks."
            : "Start cooking with quick permits, no delays, and a private food business in a ready-to-use kitchen."}
        </p>
        <Button render={<Link href="/locations" />}>
          View locations
          {home && (
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={16}
              className="inline-icon"
              aria-hidden="true"
            />
          )}
        </Button>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap">
        <h2 className="small-heading">
          Our <span>locations</span>
        </h2>
        <p className="footer-intro">
          Explore kitchen markets across India, from Gujarat and Maharashtra to
          the north and south.
        </p>
        <div className="footer-columns">
          {regions.map(([region, ...cities]) => (
            <div key={region}>
              <h3>{region}</h3>
              {cities.map((city) => (
                <Link href={locationHref(city)} key={city}>
                  {city}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-columns footer-links">
          <div>
            <h3>Use cases</h3>
            <Link href="/locations">Open new locations</Link>
            <Link href="/food-production">Food production</Link>
            <Link href="/#uses">Offload delivery</Link>
          </div>
          <div id="customers">
            <h3>Customers</h3>
            <Link href="/food-production#customers">National chains</Link>
            <Link href="/food-production#customers">Scaling brands</Link>
            <Link href="/pricing?goal=start">New concepts</Link>
          </div>
          <div>
            <h3>Contact</h3>
            <Link href="/pricing">Pricing inquiry</Link>
            <span>Instagram</span>
            <span>Facebook</span>
            <span>LinkedIn</span>
            <span>TikTok</span>
            <span>Twitter</span>
            <span>YouTube</span>
          </div>
          <div>
            <h3>Site map</h3>
            <Link href="/locations">Locations</Link>
            <Link href="/food-production#faq">FAQ</Link>
            <Link href="/#uses">About</Link>
            <span>Blog</span>
            <span>Careers</span>
            <span>Restaurant P&amp;L Calculator</span>
          </div>
        </div>
        <div className="footer-promos">
          <Link href="/pricing">
            <span className="footer-promo-icon" aria-hidden="true">
              <HugeiconsIcon icon={Calendar03Icon} size={24} />
            </span>
            <div>
              <strong>Tour a kitchen</strong>
              <span>Tell us your preferred city and the space you need.</span>
            </div>
          </Link>
          <Link href="/food-production#benefits">
            <span className="footer-promo-icon" aria-hidden="true">
              <HugeiconsIcon icon={ChefHatIcon} size={24} />
            </span>
            <div>
              <strong>Why it&apos;s better</strong>
              <span>
                The economics of how it works and why it&apos;s better.
              </span>
            </div>
          </Link>
        </div>
        <div className="copyright">
          <span>©2026 Maa Ka Chaska.</span>
          <ul className="footer-legal">
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Cookie Policy</li>
            <li>Manage Cookies</li>
            <li>
              <PhotoCredits />
            </li>
          </ul>
        </div>
      </div>
      <p className="footer-logo" aria-hidden="true">
        <span>
          <FooterIllustration />
          {"aa Ka Chaska."}
        </span>
      </p>
    </footer>
  );
}
