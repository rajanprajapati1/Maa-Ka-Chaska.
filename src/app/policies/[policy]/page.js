import { notFound } from "next/navigation";
import { StorefrontIntro } from "@/components/storefront/page-intro";
import { Card } from "@/components/ui/card";
import { pageMetadata } from "@/lib/storefront/seo";

const policies = {
  privacy: {
    title: "Privacy policy",
    description:
      "Learn how Maa Ka Chaska handles browser-stored orders, WhatsApp enquiries and its outlet map.",
    paragraphs: [
      "Your dish selections and quantities are stored in your browser so you can return to your order. You can remove them by clearing your order or your browser’s site data.",
      "The order and enquiry forms prepare a message for WhatsApp. The kitchen receives the information you choose to send there. When the outlet map is available, the map is provided by Google Maps.",
    ],
  },
  terms: {
    title: "Terms of use",
    description:
      "Read Maa Ka Chaska’s website terms for menu previews, kitchen confirmations, pickup and delivery.",
    paragraphs: [
      "The site includes sample dishes, prices and images. Ask the kitchen to confirm its current menu, ingredients and prices before ordering.",
      "The kitchen confirms whether it can accept your request and shares any pickup or delivery details in the conversation.",
    ],
  },
  ordering: {
    title: "Ordering policy",
    description:
      "Read how to send a WhatsApp order and confirm availability, prices, pickup, delivery and changes with Maa Ka Chaska.",
    paragraphs: [
      "Select your dishes and review your quantities on the Order page. When WhatsApp is available, open the prepared message and send it to the kitchen.",
      "Confirm availability, the final amount, and pickup or delivery arrangements in the chat. Ask the kitchen directly about changes or cancellations after confirmation.",
      "If you have a food allergy, ask the kitchen about ingredients and cross-contact before you confirm.",
    ],
  },
};

function getPolicy(name) {
  return Object.hasOwn(policies, name) ? policies[name] : notFound();
}

export function generateStaticParams() {
  return Object.keys(policies).map((policy) => ({ policy }));
}

export async function generateMetadata({ params }) {
  const { policy } = await params;
  const { title, description } = getPolicy(policy);
  return pageMetadata({ title, description, path: `/policies/${policy}` });
}

export default async function PolicyPage({ params }) {
  const { policy } = await params;
  const { title, paragraphs } = getPolicy(policy);
  return (
    <main className="wrap storefront-page storefront-reading">
      <StorefrontIntro title={title} />
      <Card className="storefront-panel storefront-policy" render={<article />}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Card>
    </main>
  );
}
