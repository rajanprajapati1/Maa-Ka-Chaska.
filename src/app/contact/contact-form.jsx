"use client";

import { SentIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { whatsappUrl } from "@/lib/storefront/data";

const topics = [
  "General enquiry",
  "Menu and ingredients",
  "Order and pickup",
  "Feedback",
].map((topic) => ({ label: topic, value: topic }));

const messageLimit = 1000;

export function ContactForm({ whatsapp }) {
  const formId = useId();
  const [messageLength, setMessageLength] = useState(0);
  const [status, setStatus] = useState("");
  const [manualDraft, setManualDraft] = useState("");

  function resetFeedback(event) {
    event?.currentTarget.setCustomValidity("");
    setStatus("");
    setManualDraft("");
  }

  async function submitEnquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name").trim();
    const message = data.get("message").trim();
    const emptyField = !name ? "name" : !message ? "message" : null;

    if (emptyField) {
      const field = form.elements.namedItem(emptyField);
      field.setCustomValidity(
        !name ? "Enter your name." : "Enter your message.",
      );
      field.reportValidity();
      return;
    }

    const draft = `Namaste Maa Ka Chaska! My name is ${name}.\n\nTopic: ${data.get("topic")}\n\n${message}`;
    const destination = whatsappUrl(whatsapp, draft);
    if (destination) {
      window.open(destination, "_blank", "noopener,noreferrer");
      setStatus("Your message is ready to send in WhatsApp.");
      return;
    }

    try {
      await navigator.clipboard.writeText(draft);
      setManualDraft("");
      setStatus("Enquiry copied.");
    } catch {
      setManualDraft(draft);
      setStatus("Select and copy the prepared enquiry below.");
    }
  }

  return (
    <form
      method="post"
      className="storefront-contact-form"
      onSubmit={submitEnquiry}
      aria-labelledby="contact-title"
    >
      <div className="contact-form-row">
        <Field className="contact-form-field">
          <FieldLabel htmlFor={`${formId}-name`}>Your name</FieldLabel>
          <Input
            id={`${formId}-name`}
            name="name"
            autoComplete="name"
            placeholder="Full name"
            required
            maxLength={100}
            onChange={resetFeedback}
          />
        </Field>
        <Field className="contact-form-field">
          <FieldLabel htmlFor={`${formId}-topic`}>Topic</FieldLabel>
          <Select
            name="topic"
            items={topics}
            defaultValue={topics[0].value}
            onValueChange={() => resetFeedback()}
          >
            <SelectTrigger
              id={`${formId}-topic`}
              className="contact-form-select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectGroup>
                {topics.map(({ label, value }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field className="contact-form-field">
        <FieldLabel htmlFor={`${formId}-message`}>Your message</FieldLabel>
        <Textarea
          id={`${formId}-message`}
          name="message"
          className="storefront-message"
          placeholder="How can we help?"
          rows={5}
          maxLength={messageLimit}
          required
          aria-describedby={`${formId}-limit`}
          onChange={(event) => {
            resetFeedback(event);
            setMessageLength(event.currentTarget.value.length);
          }}
        />
      </Field>

      <div className="contact-form-footer">
        <Button type="submit">
          <HugeiconsIcon icon={SentIcon} size={18} aria-hidden="true" />
          {whatsapp ? "Continue to WhatsApp" : "Copy enquiry"}
        </Button>
        <span id={`${formId}-limit`} className="contact-form-limit">
          {messageLength} / {messageLimit} characters
        </span>
      </div>
      <output className="contact-form-status">{status}</output>
      {manualDraft && (
        <Textarea
          className="storefront-message"
          aria-label="Prepared enquiry"
          readOnly
          rows={5}
          value={manualDraft}
        />
      )}
    </form>
  );
}
