"use client";

import { useEffect, useState } from "react";
import { addToCart } from "@/lib/cart-store";
import { CartIcon, CheckIcon, MinusIcon, PlusIcon } from "./icons";

export default function AddToCartButton({
  slug,
  withQty = false,
  compact = false,
}: {
  slug: string;
  withQty?: boolean;
  compact?: boolean;
}) {
  const [qty, setQty] = useState(1);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 1600);
    return () => clearTimeout(t);
  }, [done]);

  function add() {
    addToCart(slug, qty);
    setDone(true);
  }

  const button = (
    <button
      type="button"
      onClick={add}
      className={`btn flex-1 ${done ? "bg-emerald-600 text-white" : "btn-navy"} ${compact ? "!px-3 !py-2 text-xs sm:text-sm" : ""}`}
    >
      {done ? <CheckIcon width={18} height={18} /> : <CartIcon width={18} height={18} />}
      {done ? "تمت الإضافة" : "أضف للسلة"}
    </button>
  );

  if (!withQty) return button;

  return (
    <div className="flex w-full items-stretch gap-2">
      <div className="flex items-center rounded-xl border border-navy-900/20 bg-white">
        <button type="button" aria-label="زيادة الكمية" onClick={() => setQty((q) => Math.min(q + 1, 9999))} className="px-3 py-2 hover:text-brand-red">
          <PlusIcon width={16} height={16} />
        </button>
        <input
          aria-label="الكمية"
          inputMode="numeric"
          value={qty}
          onChange={(e) => {
            const n = parseInt(e.target.value.replace(/\D/g, ""), 10);
            setQty(Number.isNaN(n) || n < 1 ? 1 : Math.min(n, 9999));
          }}
          className="w-12 bg-transparent text-center text-sm font-bold outline-none"
        />
        <button type="button" aria-label="تقليل الكمية" onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-2 hover:text-brand-red">
          <MinusIcon width={16} height={16} />
        </button>
      </div>
      {button}
    </div>
  );
}
