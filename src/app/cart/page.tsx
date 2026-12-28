"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MinusIcon, PlusIcon, TrashIcon, WhatsAppIcon } from "@/components/icons";
import { formatPrice, getProduct } from "@/data/products";
import { clearCart, removeFromCart, setQty, useCart } from "@/lib/cart-store";
import { whatsappLink } from "@/lib/site";

export default function CartPage() {
  const cart = useCart();
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");

  const lines = cart.flatMap((i) => {
    const p = getProduct(i.slug);
    return p ? [{ p, qty: i.qty }] : [];
  });
  const total = lines.reduce((s, l) => s + (l.p.price ?? 0) * l.qty, 0);
  const totalQty = lines.reduce((s, l) => s + l.qty, 0);

  function buildMessage() {
    const rows = lines.map(
      (l, idx) => `${idx + 1}. ${l.p.name} × ${l.qty}${l.p.price ? ` (سعر الجملة ${formatPrice(l.p.price)})` : ""}`,
    );
    return [
      "مرحباً باريس لتجارة اكسسوارات الموبايل جملة، أرغب بطلب المنتجات التالية:",
      "",
      ...rows,
      "",
      `إجمالي القطع: ${totalQty}`,
      `المجموع التقديري: ${formatPrice(total)}`,
      name.trim() ? `الاسم: ${name.trim()}` : "",
      notes.trim() ? `ملاحظات: ${notes.trim()}` : "",
    ]
      .filter((l, i, a) => l !== "" || (a[i - 1] !== "" && i !== a.length - 1))
      .join("\n");
  }

  if (lines.length === 0) {
    return (
      <div className="container-x py-16 text-center">
        <h1 className="text-2xl font-black text-navy-900">سلة الطلبات فارغة</h1>
        <p className="mt-2 text-slate-600">تصفح المنتجات وأضف ما تحتاجه ثم أرسل طلبك عبر واتساب.</p>
        <div className="mt-5 flex justify-center gap-3">
          <Link href="/products" className="btn btn-gold">تصفح المنتجات</Link>
          <Link href="/offers" className="btn btn-outline">قائمة أسعار الجملة</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-navy-900 sm:text-3xl">سلة الطلبات</h1>
        <button onClick={clearCart} className="flex items-center gap-1 text-sm font-bold text-brand-red hover:underline">
          <TrashIcon width={16} height={16} /> إفراغ السلة
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <ul className="space-y-3 lg:col-span-2">
          {lines.map(({ p, qty }) => (
            <li key={p.slug} className="flex gap-3 rounded-2xl border border-navy-900/10 bg-white p-3 shadow-sm sm:gap-4">
              <Link href={`/products/${p.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-navy-100 sm:h-28 sm:w-28">
                <Image src={p.image} alt={p.name} fill sizes="112px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link href={`/products/${p.slug}`} className="line-clamp-2 font-extrabold text-navy-900 hover:text-brand-red">{p.name}</Link>
                <div className="mt-1 text-sm text-slate-600">سعر الجملة: <b className="text-brand-red">{formatPrice(p.price)}</b></div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                  <div className="flex items-center rounded-xl border border-navy-900/20">
                    <button aria-label="زيادة الكمية" onClick={() => setQty(p.slug, qty + 1)} className="px-3 py-2 hover:text-brand-red"><PlusIcon width={16} height={16} /></button>
                    <input
                      aria-label="الكمية"
                      inputMode="numeric"
                      value={qty}
                      onChange={(e) => {
                        const n = parseInt(e.target.value.replace(/\D/g, ""), 10);
                        if (!Number.isNaN(n)) setQty(p.slug, n);
                      }}
                      className="w-14 bg-transparent text-center font-bold outline-none"
                    />
                    <button aria-label="تقليل الكمية" onClick={() => setQty(p.slug, Math.max(1, qty - 1))} className="px-3 py-2 hover:text-brand-red"><MinusIcon width={16} height={16} /></button>
                  </div>
                  <div className="font-black text-navy-900">{formatPrice((p.price ?? 0) * qty)}</div>
                  <button onClick={() => removeFromCart(p.slug)} aria-label={`حذف ${p.name}`} className="rounded-lg p-2 text-brand-red hover:bg-red-50">
                    <TrashIcon width={18} height={18} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl bg-navy-900 p-5 text-white lg:sticky lg:top-44">
          <h2 className="text-lg font-extrabold text-gold-400">ملخص الطلب</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-white/70">عدد الأصناف</dt><dd className="font-bold">{lines.length}</dd></div>
            <div className="flex justify-between"><dt className="text-white/70">إجمالي القطع</dt><dd className="font-bold">{totalQty}</dd></div>
            <div className="flex justify-between border-t border-white/15 pt-2 text-base"><dt>المجموع التقديري</dt><dd className="font-black text-gold-400">{formatPrice(total)}</dd></div>
          </dl>
          <p className="mt-2 text-xs text-white/60">المجموع تقديري حسب أسعار الجملة المعروضة، ويتم تأكيد السعر النهائي والكميات عبر واتساب.</p>

          <label className="mt-4 block text-sm font-bold" htmlFor="c-name">الاسم (اختياري)</label>
          <input id="c-name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl bg-white px-3 py-2.5 text-sm text-slate-900 outline-none" />
          <label className="mt-3 block text-sm font-bold" htmlFor="c-notes">ملاحظات (اختياري)</label>
          <textarea id="c-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className="mt-1 w-full rounded-xl bg-white px-3 py-2.5 text-sm text-slate-900 outline-none" />

          <a
            href={whatsappLink(buildMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa mt-4 w-full !py-3 text-base"
          >
            <WhatsAppIcon width={22} height={22} /> إرسال الطلب عبر واتساب
          </a>
          <Link href="/products" className="mt-3 block text-center text-sm text-white/80 hover:text-gold-400">← متابعة التسوق</Link>
        </aside>
      </div>
    </div>
  );
}
