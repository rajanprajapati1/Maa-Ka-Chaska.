"use client";

import { Button } from "@/components/ui/button";
import { adjustQuantity } from "@/lib/storefront/cart";

export function DishQuantity({ dish, quantity }) {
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
