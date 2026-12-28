"use client";

import { useSyncExternalStore } from "react";

export type CartItem = { slug: string; qty: number };

const KEY = "paris-cart-v1";
const EMPTY: CartItem[] = [];
let items: CartItem[] | null = null;
const listeners = new Set<() => void>();

function load(): CartItem[] {
  if (items === null) {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      items = Array.isArray(parsed)
        ? parsed.filter(
            (i): i is CartItem =>
              i && typeof i.slug === "string" && Number.isInteger(i.qty) && i.qty > 0,
          )
        : [];
    } catch {
      items = [];
    }
  }
  return items;
}

function commit(next: CartItem[]) {
  items = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* التخزين غير متاح */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      items = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function addToCart(slug: string, qty = 1) {
  const current = load();
  const found = current.find((i) => i.slug === slug);
  commit(
    found
      ? current.map((i) => (i.slug === slug ? { ...i, qty: Math.min(i.qty + qty, 9999) } : i))
      : [...current, { slug, qty }],
  );
}

export function setQty(slug: string, qty: number) {
  if (qty <= 0) return removeFromCart(slug);
  commit(load().map((i) => (i.slug === slug ? { ...i, qty: Math.min(qty, 9999) } : i)));
}

export function removeFromCart(slug: string) {
  commit(load().filter((i) => i.slug !== slug));
}

export function clearCart() {
  commit([]);
}

export function useCart() {
  return useSyncExternalStore(subscribe, load, () => EMPTY);
}
