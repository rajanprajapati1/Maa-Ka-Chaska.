"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export function Accordion(props) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

export function AccordionItem(props) {
  return <AccordionPrimitive.Item data-slot="accordion-item" {...props} />;
}

export function AccordionTrigger({ children, ...props }) {
  return (
    <AccordionPrimitive.Header data-slot="accordion-header">
      <AccordionPrimitive.Trigger data-slot="accordion-trigger" {...props}>
        {children}
        <HugeiconsIcon
          icon={Add01Icon}
          size={20}
          className="accordion-expand"
          aria-hidden="true"
        />
        <HugeiconsIcon
          icon={MinusSignIcon}
          size={20}
          className="accordion-collapse"
          aria-hidden="true"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent(props) {
  return <AccordionPrimitive.Panel data-slot="accordion-content" {...props} />;
}
