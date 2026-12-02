"use client";

import {
  Cancel01Icon,
  Menu01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

const links = [
  ["Food Menu", "/menu"],
  ["Our Story", "/our-story"],
  ["Outlet", "/outlet"],
  ["Contact", "/contact"],
];

function DishSearch({ variant = "" }) {
  return (
    <search
      className={`location-search ${variant}`}
      aria-label="Search the food menu"
    >
      <form action="/menu" className="search-bar">
        <Input
          name="q"
          type="search"
          aria-label="Search dishes"
          placeholder="Search dishes…"
          maxLength={100}
        />
        <Button
          variant="plain"
          type="submit"
          className="search-submit"
          aria-label="Search"
        >
          <HugeiconsIcon icon={Search01Icon} size={16} aria-hidden="true" />
        </Button>
      </form>
    </search>
  );
}

function SiteMenu() {
  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger
        aria-label="Open site menu"
        render={<Button variant="icon" className="menu-trigger" />}
      >
        <HugeiconsIcon icon={Menu01Icon} size={20} aria-hidden="true" />
      </DrawerTrigger>
      <DrawerContent
        className="site-menu"
        overlayClassName="site-menu-backdrop"
      >
        <div className="site-menu-header">
          <DrawerTitle>Maa Ka Chaska</DrawerTitle>
          <DrawerClose
            render={<Button variant="icon" aria-label="Close site menu" />}
          >
            <HugeiconsIcon icon={Cancel01Icon} size={22} aria-hidden="true" />
          </DrawerClose>
        </div>
        <nav className="site-menu-body" aria-label="Site menu">
          <div className="site-menu-group">
            <ul>
              {[...links, ["FAQs", "/faq"]].map(([label, href]) => (
                <li key={href}>
                  <DrawerClose
                    nativeButton={false}
                    render={<Link href={href} />}
                  >
                    {label}
                  </DrawerClose>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="site-menu-footer">
          <DrawerClose
            nativeButton={false}
            render={<Button render={<Link href="/order" />} />}
          >
            Order online
          </DrawerClose>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" href="/" aria-label="Maa Ka Chaska home">
          Maa Ka Chaska.
        </Link>
        <DishSearch variant="nav-search" />
        <div className="header-actions">
          <NavigationMenu aria-label="Main navigation" className="nav-area">
            <NavigationMenuList className="nav-links">
              {links.map(([label, href]) => (
                <NavigationMenuItem className="nav-desktop-item" key={href}>
                  <NavigationMenuLink render={<Link href={href} />}>
                    {label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
          <Button className="price-nav" render={<Link href="/order" />}>
            Order online
          </Button>
          <SiteMenu />
        </div>
      </div>
    </header>
  );
}
