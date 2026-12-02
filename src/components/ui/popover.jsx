"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";

const fixedPlacement = {
  side: "none",
  align: "none",
  fallbackAxisSide: "none",
};

export function Popover(props) {
  return <PopoverPrimitive.Root {...props} />;
}

export function PopoverTrigger(props) {
  return <PopoverPrimitive.Trigger {...props} />;
}

export function PopoverContent({
  anchor,
  container,
  align = "start",
  side = "bottom",
  sideOffset = 6,
  positionClassName,
  ...props
}) {
  return (
    <PopoverPrimitive.Portal
      container={container}
      data-slot="popover-portal"
      style={{ display: "contents" }}
    >
      <PopoverPrimitive.Positioner
        anchor={anchor}
        align={align}
        side={side}
        sideOffset={sideOffset}
        collisionAvoidance={fixedPlacement}
        className={positionClassName}
      >
        <PopoverPrimitive.Popup
          data-slot="popover-content"
          initialFocus={false}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}
