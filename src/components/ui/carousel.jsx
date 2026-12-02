"use client";

import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import useEmblaCarousel from "embla-carousel-react";
import { createContext, useContext, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

const CarouselContext = createContext(null);
const options = { align: "start" };

export function Carousel({ className, "aria-label": label, ...props }) {
  const [viewport, api] = useEmblaCarousel(options);
  const [position, setPosition] = useState({ previous: false, next: true });

  useEffect(() => {
    if (!api) return;

    function update() {
      setPosition({ previous: api.canScrollPrev(), next: api.canScrollNext() });
    }

    update();
    api.on("select", update).on("reInit", update);
    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api]);

  return (
    <CarouselContext.Provider value={{ viewport, api, position }}>
      <section
        aria-label={label}
        data-slot="carousel"
        aria-roledescription="carousel"
        className={cn("carousel", className)}
        {...props}
      />
    </CarouselContext.Provider>
  );
}

export function CarouselContent({ className, ...props }) {
  const { viewport } = useContext(CarouselContext);

  return (
    <div className="carousel-viewport" ref={viewport}>
      <div
        data-slot="carousel-content"
        className={cn("carousel-track", className)}
        {...props}
      />
    </div>
  );
}

export function CarouselItem(props) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: A carousel slide is an ARIA group, independent of form fields.
    <div
      data-slot="carousel-item"
      className="carousel-slide"
      role="group"
      aria-roledescription="slide"
      {...props}
    />
  );
}

export function CarouselPrevious(props) {
  const { api, position } = useContext(CarouselContext);
  return (
    <Button
      variant="icon"
      disabled={!position.previous}
      aria-label="Previous slide"
      onClick={() => api?.scrollPrev()}
      {...props}
    >
      <HugeiconsIcon icon={ArrowLeft02Icon} size={20} aria-hidden="true" />
    </Button>
  );
}

export function CarouselNext(props) {
  const { api, position } = useContext(CarouselContext);
  return (
    <Button
      variant="icon"
      disabled={!position.next}
      aria-label="Next slide"
      onClick={() => api?.scrollNext()}
      {...props}
    >
      <HugeiconsIcon icon={ArrowRight02Icon} size={20} aria-hidden="true" />
    </Button>
  );
}
