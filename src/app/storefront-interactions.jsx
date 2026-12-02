"use client";

import {
  Cancel01Icon,
  Search01Icon,
  ShoppingBag01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { adjustQuantity, quantityOf, useCart } from "./cart";
import {
  buildOrderMessage,
  categories,
  dishes,
  faqs,
  rupees,
  whatsappUrl,
} from "./storefront-data";

function Quantity({ dish, quantity }) {
  return (
    <div className="dish-quantity">
      <Button
        variant="icon"
        aria-label={`Remove one ${dish.name}`}
        onClick={() => adjustQuantity(dish.id, -1)}
        disabled={quantity === 0}
      >
        −
      </Button>
      <output aria-label={`${dish.name} in your order`}>{quantity}</output>
      <Button
        variant="icon"
        aria-label={`Add one ${dish.name}`}
        onClick={() => adjustQuantity(dish.id, 1)}
        disabled={quantity >= 99}
      >
        +
      </Button>
    </div>
  );
}

function DishCard({ dish, quantity }) {
  return (
    <Card className="listing dish-card">
      <div className="listing-image">
        <Image
          src={`/storefront/${dish.id}.webp`}
          alt={dish.name}
          fill
          sizes="(max-width: 540px) 100vw, (max-width: 850px) 50vw, 33vw"
        />
      </div>
      <CardContent className="listing-copy">
        <p className="dish-hindi" lang="hi">
          {dish.hindi}
        </p>
        <h3>{dish.name}</h3>
        <p>{dish.description}</p>
        <div className="dish-card-bottom">
          <strong>{rupees(dish.price)}</strong>
          <Quantity dish={dish} quantity={quantity} />
        </div>
      </CardContent>
    </Card>
  );
}

export function FoodCatalog({ featured = false, initialQuery = "" }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState(initialQuery);
  const cart = useCart();
  const count = dishes.reduce(
    (total, dish) => total + quantityOf(cart, dish.id),
    0,
  );
  const search = query.trim().toLocaleLowerCase("en-IN");
  const items = featured
    ? dishes.slice(0, 3)
    : dishes.filter(
        (dish) =>
          (category === "all" || category === dish.category) &&
          `${dish.name} ${dish.hindi} ${dish.description}`
            .toLocaleLowerCase("en-IN")
            .includes(search),
      );
  return (
    <>
      {!featured && (
        <div className="catalog-tools">
          <div className="catalog-search">
            <HugeiconsIcon icon={Search01Icon} size={18} aria-hidden="true" />
            <Input
              type="search"
              aria-label="Filter dishes"
              placeholder="Find a dish…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <ToggleGroup
            className="catalog-filters"
            aria-label="Menu categories"
            value={[category]}
            onValueChange={([next]) => setCategory(next ?? "all")}
          >
            <ToggleGroupItem value="all">All dishes</ToggleGroupItem>
            {categories.map(([id, name, hindi]) => (
              <ToggleGroupItem key={id} value={id}>
                {name} <span lang="hi">{hindi}</span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      )}
      {items.length ? (
        <div className="storefront-dish-grid">
          {items.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              quantity={quantityOf(cart, dish.id)}
            />
          ))}
        </div>
      ) : (
        <output className="storefront-empty">
          No dishes found. Try another name or category.
        </output>
      )}
      {(!featured || count > 0) && (
        <div className="storefront-actions">
          <Button render={<Link href="/order" />}>
            {count > 0 ? `Review order (${count})` : "View your order"}
          </Button>
        </div>
      )}
    </>
  );
}

export function OrderReview({ whatsapp }) {
  const cart = useCart();
  const items = dishes
    .map((dish) => ({ ...dish, quantity: quantityOf(cart, dish.id) }))
    .filter(({ quantity }) => quantity > 0);
  const subtotal = items.reduce(
    (total, { price, quantity }) => total + price * quantity,
    0,
  );
  const message = buildOrderMessage(items);
  const destination = whatsappUrl(whatsapp, message);
  const [copyResult, setCopyResult] = useState(null);

  async function copyOrder() {
    try {
      await navigator.clipboard.writeText(message);
      setCopyResult({ message, success: true });
    } catch {
      setCopyResult({ message, success: false });
    }
  }

  if (!items.length) {
    return (
      <Card className="storefront-panel storefront-empty order-empty">
        <HugeiconsIcon icon={ShoppingBag01Icon} size={30} aria-hidden="true" />
        <h2>Your bag is empty</h2>
        <p>Add dishes from the menu to start your order.</p>
        <Button render={<Link href="/menu" />}>Browse menu</Button>
      </Card>
    );
  }

  return (
    <div className="order-layout">
      <Card className="storefront-panel order-dishes">
        <h2>Your dishes</h2>
        <ul className="order-items">
          {items.map((dish) => (
            <li key={dish.id}>
              <div className="order-dish-name">
                <Image
                  src={`/storefront/${dish.id}.webp`}
                  alt=""
                  width={64}
                  height={64}
                />
                <div>
                  <strong>{dish.name}</strong>
                  <p>{rupees(dish.price)} each</p>
                </div>
              </div>
              <Quantity dish={dish} quantity={dish.quantity} />
              <strong>{rupees(dish.price * dish.quantity)}</strong>
            </li>
          ))}
        </ul>
        <div className="storefront-actions">
          <Button variant="outline" render={<Link href="/menu" />}>
            Keep browsing
          </Button>
        </div>
      </Card>
      <Card className="storefront-panel order-summary">
        <h2>Order summary</h2>
        <Separator />
        <div className="order-subtotal">
          <span>Sample subtotal</span>
          <strong>{rupees(subtotal)}</strong>
        </div>
        <div className="storefront-actions order-actions">
          {destination ? (
            <Button
              render={
                <a href={destination} target="_blank" rel="noopener noreferrer">
                  Continue to WhatsApp
                </a>
              }
            />
          ) : (
            <Button onClick={copyOrder}>Copy order</Button>
          )}
        </div>
        {destination ? (
          <p className="storefront-note">
            Send the prepared message in WhatsApp. The kitchen will confirm the
            order and final price in the chat.
          </p>
        ) : (
          <>
            <p className="storefront-note">
              WhatsApp ordering will open when the kitchen publishes its number.
              You can copy your order for now.
            </p>
            <Textarea
              className="storefront-message"
              aria-label="Prepared order message"
              value={message}
              readOnly
              rows={8}
            />
            <output className="order-status">
              {copyResult?.message === message &&
                (copyResult.success
                  ? "Order copied."
                  : "Select and copy the order message above.")}
            </output>
          </>
        )}
      </Card>
    </div>
  );
}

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
