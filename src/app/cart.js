"use client";

import { useSyncExternalStore } from "react";

const storageKey = "maa-ka-chaska-order";
const changeEvent = "maa-ka-chaska-order-change";
const emptyCart = "{}";
let fallbackCart;

function getSnapshot() {
  if (fallbackCart !== undefined) return fallbackCart;
  try {
    return localStorage.getItem(storageKey) ?? emptyCart;
  } catch {
    return emptyCart;
  }
}

function subscribe(callback) {
  window.addEventListener(changeEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(changeEvent, callback);
    window.removeEventListener("storage", callback);
  };
}

function parseCart(snapshot) {
  try {
    const cart = JSON.parse(snapshot);
    return cart && typeof cart === "object" && !Array.isArray(cart) ? cart : {};
  } catch {
    return {};
  }
}

export function quantityOf(cart, id) {
  const quantity = cart[id];
  return Number.isInteger(quantity) && quantity > 0 && quantity <= 99
    ? quantity
    : 0;
}

export function adjustQuantity(id, amount) {
  const cart = parseCart(getSnapshot());
  const quantity = Math.min(99, quantityOf(cart, id) + amount);
  if (quantity > 0) cart[id] = quantity;
  else delete cart[id];

  const snapshot = JSON.stringify(cart);
  try {
    localStorage.setItem(storageKey, snapshot);
    fallbackCart = undefined;
  } catch {
    fallbackCart = snapshot;
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function useCart() {
  return parseCart(
    useSyncExternalStore(subscribe, getSnapshot, () => emptyCart),
  );
}
