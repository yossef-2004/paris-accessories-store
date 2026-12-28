import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import { BackButton } from "@/components/BackButton";
import { inquiryMessage } from "@/components/ProductCard";
import { WhatsAppIcon } from "@/components/icons";
import { categories, formatPrice, productsByCategory } from "@/data/products";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "عروض وأسعار الجملة",
  description: "قائمة أسعار الجملة الكاملة لإكسسوارات الموبايل مرتبة حسب الأقسام.",
};

export default function OffersPage() {
  return (
    <div className="container-x py-8">
      <div className="mb-6">
        <BackButton />
      </div>
      <h1 className="text-2xl font-black text-navy-900 sm:text-3xl">عروض وأسعار الجملة</h1>
      <p className="mt-2 text-slate-600">
        قائمة أسعار الجملة لجميع المنتجات بالدينار العراقي، مرتبة حسب القسم. أضف ما تريد إلى سلة الطلبات أو اطلبه مباشرة عبر واتساب.
      </p>

      <div className="mt-5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        {categories.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="shrink-0 rounded-full border border-navy-900/15 bg-white px-3.5 py-1.5 text-sm font-bold text-navy-900 hover:border-gold-500">
            {c.short}
          </a>
        ))}
      </div>

      {categories.map((c) => (
        <section key={c.id} id={c.id} className="scroll-mt-44 pt-10">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-navy-900">{c.name}</h2>
            <Link href={`/products?cat=${c.id}`} className="text-sm font-bold text-brand-red hover:underline">عرض كبطاقات</Link>
          </div>
          <ul className="divide-y divide-navy-900/10 overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm">
            {productsByCategory(c.id).map((p) => (
              <li key={p.slug} className="flex flex-wrap items-center gap-3 p-3 sm:flex-nowrap sm:gap-4">
                <Link href={`/products/${p.slug}`} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-navy-100">
                  <Image src={p.image} alt={p.name} fill sizes="80px" className="object-cover" />
                </Link>
                <div className="min-w-0 flex-1 basis-40">
                  <Link href={`/products/${p.slug}`} className="line-clamp-2 text-sm font-extrabold text-navy-900 hover:text-brand-red sm:text-base">{p.name}</Link>
                  <div className="mt-1 text-xs text-slate-500">متوفر للبيع بالجملة</div>
                </div>
                <div className="text-lg font-black text-brand-red sm:w-32 sm:text-center">{formatPrice(p.price)}</div>
                <div className="flex w-full gap-2 sm:w-auto">
                  <div className="flex-1 sm:w-36"><AddToCartButton slug={p.slug} compact /></div>
                  <a href={whatsappLink(inquiryMessage(p))} target="_blank" rel="noopener noreferrer" aria-label={`استفسار عن ${p.name}`} className="btn btn-wa !px-3 !py-2">
                    <WhatsAppIcon width={20} height={20} />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
