"use client";

import { ShoppingBag01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { DishQuantity } from "@/components/storefront/dish-quantity";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { quantityOf, useCart } from "@/lib/storefront/cart";
import {
  buildOrderMessage,
  dishes,
  rupees,
  whatsappUrl,
} from "@/lib/storefront/data";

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
              <DishQuantity dish={dish} quantity={dish.quantity} />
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
