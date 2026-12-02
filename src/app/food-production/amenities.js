"use client";

import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { imagePath } from "../kitchens";

const amenities = [
  ["Kitchens", "production-kitchen", "Private commercial kitchen"],
  [
    "Pickup lobby",
    null,
    "Plan a pickup point with easy access for delivery partners.",
  ],
  ["Cold storage", null, "Cold storage availability varies by facility."],
  ["Dry storage", null, "Dry storage availability varies by facility."],
  ["Common areas", "production-kitchen", "Kitchen prep and washing stations"],
];

export default function Amenities() {
  return (
    <Tabs defaultValue={amenities[0][0]}>
      <TabsList
        activateOnFocus
        className="amenity-tabs"
        aria-label="Explore common area amenities"
      >
        {amenities.map(([name]) => (
          <TabsTrigger key={name} value={name}>
            {name}
          </TabsTrigger>
        ))}
      </TabsList>
      {amenities.map(([name, image, description]) => (
        <TabsContent
          className="amenity-display"
          key={name}
          value={name}
          aria-live="polite"
        >
          {image ? (
            <Image
              src={imagePath(image)}
              fill
              sizes="(max-width: 900px) 100vw, 860px"
              alt={description}
            />
          ) : (
            <p>{description}</p>
          )}
        </TabsContent>
      ))}
    </Tabs>
  );
}
