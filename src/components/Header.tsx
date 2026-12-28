"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { categories } from "@/data/products";
import { useCart } from "@/lib/cart-store";
import { site, whatsappLink } from "@/lib/site";
import {
  CartIcon,
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  SearchIcon,
  WhatsAppIcon,
} from "./icons";

const nav = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "كل المنتجات" },
  { href: "/products?featured=1", label: "المنتجات المميزة" },
  { href: "/#latest", label: "أحدث المنتجات" },
  { href: "/offers", label: "عروض وأسعار الجملة" },
  { href: "/#location", label: "الموقع" },
  { href: "/#contact", label: "تواصل معنا" },
];

export default function Header() {
  const router = useRouter();
  const cart = useCart();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const count = cart.reduce((s, i) => s + i.qty, 0);

  function onSearch(e: FormEvent) {
    e.preventDefault();
    setOpen(false);
    router.push(q.trim() ? `/products?q=${encodeURIComponent(q.trim())}` : "/products");
  }

  return (
    <header className="sticky top-0 z-40 shadow-lg">
      {/* شريط علوي */}
      <div className="bg-navy-950 text-xs text-white/80">
        <div className="container-x flex items-center justify-between gap-3 py-1.5">
          <span className="hidden sm:inline">📍 {site.address} — {site.tagline}</span>
          <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
            <a href={`tel:${site.phoneTel}`} className="flex items-center gap-1.5 font-bold text-gold-400" dir="ltr">
              <PhoneIcon width={14} height={14} /> {site.phoneDisplay}
            </a>
            <a
              href={whatsappLink("مرحباً، أرغب بالاستفسار عن أسعار الجملة")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white"
            >
              <WhatsAppIcon width={14} height={14} /> واتساب
            </a>
          </div>
        </div>
      </div>

      {/* الشريط الرئيسي */}
      <div className="bg-navy-900 text-white">
        <div className="container-x flex items-center gap-3 py-3">
          <button
            className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>

          <Link href="/" className="flex shrink-0 items-center gap-2" onClick={() => setOpen(false)}>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 text-xl font-black text-navy-950">
              P
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-black text-gold-400">باريس</span>
              <span className="block text-[11px] text-white/80">اكسسوارات الموبايل جملة</span>
            </span>
          </Link>

          <form onSubmit={onSearch} className="mx-auto hidden max-w-xl flex-1 md:flex" role="search">
            <label className="sr-only" htmlFor="hdr-search">ابحث عن منتج</label>
            <input
              id="hdr-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث عن منتج بالاسم... (شاحن، سماعة، باور بانك)"
              className="w-full rounded-s-xl border-0 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
            <button className="rounded-e-xl bg-gold-400 px-4 text-navy-950 hover:bg-gold-300" aria-label="بحث">
              <SearchIcon />
            </button>
          </form>

          <div className="ms-auto flex items-center gap-2 md:ms-0">
            <Link
              href="/cart"
              className="relative flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-white/20"
              aria-label="سلة الطلبات"
            >
              <CartIcon />
              <span className="hidden sm:inline">سلة الطلبات</span>
              {count > 0 && (
                <span className="absolute -top-1.5 -start-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand-red px-1 text-[11px] font-bold">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* التنقل - حاسوب */}
        <nav className="hidden border-t border-white/10 lg:block" aria-label="التنقل الرئيسي">
          <div className="container-x flex items-center gap-1 py-1">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="rounded-lg px-3 py-2 text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-gold-400">
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      {/* شريط الأقسام */}
      <div className="border-b border-navy-900/10 bg-white">
        <div className="container-x flex gap-2 overflow-x-auto py-2 [scrollbar-width:none]">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/products?cat=${c.id}`}
              className="shrink-0 rounded-full border border-navy-900/10 bg-navy-50 px-3.5 py-1.5 text-xs font-bold text-navy-900 hover:border-gold-500 hover:bg-gold-400/20 sm:text-sm"
            >
              {c.short}
            </Link>
          ))}
          <Link href="/products?device=iphone" className="shrink-0 rounded-full border border-navy-900/10 bg-navy-50 px-3.5 py-1.5 text-xs font-bold text-navy-900 hover:border-gold-500 hover:bg-gold-400/20 sm:text-sm">
            آيفون
          </Link>
          <Link href="/products?device=android" className="shrink-0 rounded-full border border-navy-900/10 bg-navy-50 px-3.5 py-1.5 text-xs font-bold text-navy-900 hover:border-gold-500 hover:bg-gold-400/20 sm:text-sm">
            أندرويد
          </Link>
        </div>
      </div>

      {/* قائمة الموبايل */}
      {open && (
        <div className="absolute inset-x-0 top-full max-h-[75vh] overflow-y-auto bg-navy-900 pb-4 text-white shadow-2xl lg:hidden">
          <form onSubmit={onSearch} className="container-x flex pt-3 md:hidden" role="search">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث عن منتج بالاسم..."
              aria-label="ابحث عن منتج"
              className="w-full rounded-s-xl bg-white px-4 py-2.5 text-sm text-slate-900 outline-none"
            />
            <button className="rounded-e-xl bg-gold-400 px-4 text-navy-950" aria-label="بحث">
              <SearchIcon />
            </button>
          </form>
          <nav className="container-x grid gap-1 pt-3" aria-label="قائمة الموبايل">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold hover:bg-white/10">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
