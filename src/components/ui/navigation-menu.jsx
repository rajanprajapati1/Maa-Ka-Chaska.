"use client";

import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";

const collisionAvoidance = {
  side: "none",
  align: "shift",
  fallbackAxisSide: "none",
};

export function NavigationMenu(props) {
  return (
    <NavigationMenuPrimitive.Root data-slot="navigation-menu" {...props} />
  );
}

export function NavigationMenuList(props) {
  return (
    <NavigationMenuPrimitive.List data-slot="navigation-menu-list" {...props} />
  );
}

export function NavigationMenuItem(props) {
  return (
    <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" {...props} />
  );
}

export function NavigationMenuTrigger(props) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      {...props}
    />
  );
}

export function NavigationMenuLink(props) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      closeOnClick
      {...props}
    />
  );
}

export function NavigationMenuContent(props) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      {...props}
    />
  );
}

export function NavigationMenuViewport({ align, className }) {
  return (
    <NavigationMenuPrimitive.Portal>
      <NavigationMenuPrimitive.Positioner
        data-slot="navigation-menu-positioner"
        align={align}
        side="bottom"
        sideOffset={14}
        collisionPadding={14}
        collisionAvoidance={collisionAvoidance}
        className={className}
      >
        <NavigationMenuPrimitive.Popup render={<div />}>
          <NavigationMenuPrimitive.Viewport data-slot="navigation-menu-viewport" />
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  );
}
