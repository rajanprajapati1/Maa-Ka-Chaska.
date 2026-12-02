import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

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
