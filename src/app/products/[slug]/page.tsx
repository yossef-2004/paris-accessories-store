import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard, { inquiryMessage } from "@/components/ProductCard";
import { BackButton } from "@/components/BackButton";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { deviceLabels, formatPrice, getCategory, getProduct, products } from "@/data/products";
import { site, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.desc,
    openGraph: { images: [p.image], title: p.name, description: p.desc },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = getCategory(p.category)!;
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);

  return (
    <div className="container-x py-8">
      <div className="mb-6">
        <BackButton />
      </div>
      <nav className="mb-4 text-xs text-slate-500" aria-label="مسار التنقل">
        <Link href="/" className="hover:text-navy-900">الرئيسية</Link> /{" "}
        <Link href="/products" className="hover:text-navy-900">المنتجات</Link> /{" "}
        <Link href={`/products?cat=${cat.id}`} className="hover:text-navy-900">{cat.name}</Link> /{" "}
        <span className="text-navy-900">{p.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-md">
          <Image src={p.image} alt={p.name} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" />
          {p.featured && (
            <span className="absolute end-3 top-3 rounded-full bg-gold-400 px-3 py-1 text-xs font-black text-navy-950">★ منتج مميز</span>
          )}
        </div>

        <div>
          <Link href={`/products?cat=${cat.id}`} className="text-sm font-bold text-gold-600 hover:underline">{cat.name}</Link>
          <h1 className="mt-1 text-2xl font-black leading-snug text-navy-900 sm:text-3xl">{p.name}</h1>
          {p.brand && <p className="mt-1 text-sm text-slate-500">الماركة: <b dir="ltr">{p.brand}</b></p>}
          <p className="mt-4 leading-8 text-slate-700">{p.desc}</p>

          <div className="mt-5 rounded-2xl bg-navy-900 p-5 text-white">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-white/70">سعر الجملة</span>
              <span className="text-3xl font-black text-gold-400">{formatPrice(p.price)}</span>
            </div>
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold">
              <CheckIcon width={14} height={14} className="text-gold-400" /> متوفر للبيع بالجملة
            </div>
          </div>

          <h2 className="mt-6 font-extrabold text-navy-900">المواصفات والمميزات</h2>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-2 rounded-lg bg-white px-3 py-2 text-sm text-slate-700 ring-1 ring-navy-900/10">
                <CheckIcon width={16} height={16} className="mt-1 shrink-0 text-emerald-600" /> {f}
              </li>
            ))}
          </ul>

          {p.devices.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {p.devices.map((d) => (
                <Link key={d} href={`/products?device=${d}`} className="rounded-full bg-gold-400/20 px-3 py-1 text-xs font-bold text-navy-900 hover:bg-gold-400/40">
                  {deviceLabels[d]}
                </Link>
              ))}
            </div>
          )}

          <div className="mt-6 space-y-3">
            <AddToCartButton slug={p.slug} withQty />
            <div className="grid grid-cols-2 gap-3">
              <a href={whatsappLink(inquiryMessage(p))} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <WhatsAppIcon width={20} height={20} /> استفسار / طلب واتساب
              </a>
              <a href={`tel:${site.phoneTel}`} className="btn btn-outline">
                <PhoneIcon width={18} height={18} /> اتصل بنا
              </a>
            </div>
            <Link href="/cart" className="block text-center text-sm font-bold text-navy-700 hover:text-brand-red">الانتقال إلى سلة الطلبات ←</Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="section-title mb-5">منتجات مشابهة</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map((r) => <ProductCard key={r.slug} product={r} />)}
          </div>
        </section>
      )}
    </div>
  );
}
