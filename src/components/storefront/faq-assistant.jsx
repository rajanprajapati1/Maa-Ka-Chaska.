"use client";

import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { faqs } from "@/lib/storefront/data";

export function FAQAssistant() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button className="faq-assistant-trigger" />}>
        <Image src="/chewing-face.svg" alt="" width={40} height={40} />
        Ask us
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        sideOffset={12}
        positionClassName="faq-assistant-position"
        className="faq-assistant"
        aria-labelledby="faq-assistant-title"
        initialFocus
      >
        <div className="section-row">
          <h2 id="faq-assistant-title">How can we help?</h2>
          <Button
            variant="icon"
            aria-label="Close help"
            onClick={() => setOpen(false)}
          >
            <HugeiconsIcon icon={Cancel01Icon} size={18} aria-hidden="true" />
          </Button>
        </div>
        <p>Choose a question.</p>
        <div className="faq-assistant-questions">
          {faqs.map(([question], index) => (
            <Button
              variant="outline"
              key={question}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {question}
            </Button>
          ))}
        </div>
        <div aria-live="polite">
          {selected !== null && (
            <p className="faq-assistant-answer">{faqs[selected][1]}</p>
          )}
        </div>
        <Link href="/contact" onClick={() => setOpen(false)}>
          Contact the kitchen
        </Link>
      </PopoverContent>
    </Popover>
  );
}
