import {
  CookingPotIcon,
  Home01Icon,
  Store01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/storefront/seo";
import { KitchenIllustration } from "./kitchen-illustration";
import "./story.css";

export const metadata = pageMetadata({
  title: "Our Story",
  description:
    "Discover how maa ke haath ka khaana inspired Maa Ka Chaska’s homestyle Indian cloud kitchen.",
  path: "/our-story",
});

const chapters = [
  {
    icon: Home01Icon,
    title: "It began at home",
    description:
      "A roti straight off the tawa. Dal with a last-minute tadka. Maa Ka Chaska takes its cue from the little things that make a home-cooked meal worth sitting down for.",
  },
  {
    icon: CookingPotIcon,
    title: "We chose a cloud kitchen",
    description:
      "We wanted to share that feeling beyond the family table. A cloud kitchen gave us a way to start with the cooking and let people order those familiar flavours online.",
  },
  {
    icon: Store01Icon,
    title: "A place to come by",
    description:
      "Our next step is a physical outlet, a place to visit in person and make a good, homestyle meal part of your day.",
  },
];

export default function OurStoryPage() {
  return (
    <main className="our-story">
      <section className="shell story-hero" aria-labelledby="story-title">
        <div className="story-hero-copy">
          <p className="story-eyebrow">
            Our story <span aria-hidden="true">·</span>{" "}
            <span lang="hi">हमारी कहानी</span>
          </p>
          <h1 id="story-title">
            It started with <span lang="hi-Latn">maa ke haath ka khaana.</span>
          </h1>
          <p className="story-summary">
            The meals we grew up with inspired Maa Ka Chaska, a cloud kitchen
            built around the flavours of an Indian home.
          </p>
          <Button variant="outline" render={<Link href="#journey" />}>
            Follow our journey
          </Button>
        </div>
        <KitchenIllustration className="story-hero-art" />
      </section>

      <section
        className="wrap story-journey"
        id="journey"
        aria-labelledby="journey-title"
      >
        <div className="story-journey-heading">
          <p className="story-eyebrow" lang="hi">
            घर की रसोई से
          </p>
          <h2 id="journey-title">From the tawa to your table</h2>
        </div>
        <ol className="story-chapters">
          {chapters.map(({ icon, title, description }) => (
            <li className="story-chapter" key={title}>
              <span className="story-chapter-icon">
                <HugeiconsIcon icon={icon} size={28} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap story-menu" aria-labelledby="story-menu-title">
        <div>
          <h2 id="story-menu-title">What’s cooking?</h2>
          <p>
            Start with a ghar ki thali, a bowl of dal tadka, or a little
            something sweet.
          </p>
        </div>
        <Button render={<Link href="/menu" />}>Explore the menu</Button>
      </section>
    </main>
  );
}
