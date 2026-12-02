"use client";

import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  Cancel01Icon,
  FireIcon,
  PlayIcon,
  SnowIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { imagePath } from "./kitchens";
import { KitchenCard, MetroCard } from "./ui";

export function ListingCarousel({ items, kind, label }) {
  return (
    <Carousel aria-label={label}>
      <div className="carousel-nav">
        <CarouselPrevious aria-label={`Previous ${label.toLowerCase()}`} />
        <CarouselNext aria-label={`Next ${label.toLowerCase()}`} />
      </div>
      <CarouselContent
        className={kind === "layouts" ? "layout-track" : undefined}
      >
        {items.map((item) => (
          <CarouselItem key={item.id ?? item.name}>
            {kind === "layouts" ? (
              <Card className="listing plan-card" render={<article />}>
                <div className="plan-card-image">
                  <Image
                    src={imagePath(item.image)}
                    alt={`${item.name} kitchen floorplan`}
                    fill
                    sizes="(max-width: 720px) 75vw, 42vw"
                  />
                  <span>Build-to-suit</span>
                </div>
                <CardContent className="listing-copy">
                  <h3>
                    {item.name} <span>{item.size}</span>
                  </h3>
                  <p>
                    <HugeiconsIcon
                      icon={FireIcon}
                      size={14}
                      className="inline-icon"
                      aria-hidden="true"
                    />{" "}
                    Hot cooking　·　
                    <HugeiconsIcon
                      icon={SnowIcon}
                      size={14}
                      className="inline-icon"
                      aria-hidden="true"
                    />{" "}
                    Cold storage　·　Dry storage
                  </p>
                </CardContent>
              </Card>
            ) : kind === "metros" ? (
              <MetroCard cityId={item.id} />
            ) : (
              <KitchenCard kitchen={item} />
            )}
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}

export function PhotoGallery({ photos, compact = false }) {
  const trigger = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(0);

  function open(event, index) {
    trigger.current = event.currentTarget;
    setActive(index);
    setIsOpen(true);
  }

  function move(offset) {
    setActive((index) => (index + offset + photos.length) % photos.length);
  }

  function handleKey(event) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={setIsOpen}
      modal="trap-focus"
      disablePointerDismissal
    >
      {compact ? (
        <Button
          variant="icon"
          className="hero-play"
          aria-label="View kitchen photos"
          aria-haspopup="dialog"
          onClick={(event) => open(event, 0)}
        >
          <HugeiconsIcon icon={PlayIcon} size={16} aria-hidden="true" />
        </Button>
      ) : (
        <div
          className={`detail-gallery ${photos.length === 2 ? "two-photos" : ""}`}
        >
          {photos.map(([image, alt], index) => (
            <Button
              variant="plain"
              className={`detail-photo photo-${index}`}
              key={image}
              aria-label={`View photo: ${alt}`}
              aria-haspopup="dialog"
              onClick={(event) => open(event, index)}
            >
              <Image
                src={image.startsWith("/") ? image : imagePath(image)}
                alt={alt}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 720px) 100vw, 65vw"
                    : "(max-width: 720px) 50vw, 23vw"
                }
                loading={index === 0 ? "eager" : "lazy"}
              />
            </Button>
          ))}
          <Button
            variant="light"
            className="gallery-open"
            aria-haspopup="dialog"
            onClick={(event) => open(event, 0)}
          >
            Show all photos
          </Button>
        </div>
      )}
      <DialogContent
        className="photo-dialog"
        aria-describedby={undefined}
        onKeyDown={handleKey}
        finalFocus={trigger}
      >
        <div className="photo-toolbar">
          <DialogTitle>Kitchen photos</DialogTitle>
          <DialogClose
            render={<Button variant="icon" aria-label="Close photo gallery" />}
          >
            <HugeiconsIcon icon={Cancel01Icon} size={22} aria-hidden="true" />
          </DialogClose>
        </div>
        <figure>
          <Image
            src={
              photos[active][0].startsWith("/")
                ? photos[active][0]
                : imagePath(photos[active][0])
            }
            alt={photos[active][1]}
            fill
            sizes="90vw"
          />
          <figcaption className="sr-only">{photos[active][1]}</figcaption>
        </figure>
        <div className="photo-toolbar">
          <Button
            variant="icon"
            aria-label="Previous photo"
            onClick={() => move(-1)}
            disabled={photos.length < 2}
          >
            <HugeiconsIcon
              icon={ArrowLeft02Icon}
              size={20}
              aria-hidden="true"
            />
          </Button>
          <output>
            {active + 1} / {photos.length}
          </output>
          <Button
            variant="icon"
            aria-label="Next photo"
            onClick={() => move(1)}
            disabled={photos.length < 2}
          >
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={20}
              aria-hidden="true"
            />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
