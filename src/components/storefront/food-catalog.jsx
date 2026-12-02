"use client";

import { Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { DishQuantity } from "@/components/storefront/dish-quantity";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { quantityOf, useCart } from "@/lib/storefront/cart";
import { categories, dishes, rupees } from "@/lib/storefront/data";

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
          <DishQuantity dish={dish} quantity={quantity} />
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
