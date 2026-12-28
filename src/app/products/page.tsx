import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { BackButton } from "@/components/BackButton";
import { SearchIcon } from "@/components/icons";
import { categories, deviceLabels, getCategory, products, type Device } from "@/data/products";
import { brandKeywords, normalize } from "@/lib/search";

export const metadata: Metadata = {
  title: "المنتجات",
  description: "تصفح جميع إكسسوارات الموبايل بالجملة: شواحن، كيبلات، سماعات، باور بانك وحوامل.",
};

type SP = { q?: string; cat?: string; device?: string; featured?: string; sort?: string };

function href(sp: SP, patch: Partial<SP>) {
  const merged: SP = { ...sp, ...patch };
  const params = new URLSearchParams();
  (Object.entries(merged) as [string, string | undefined][]).forEach(([k, v]) => {
    if (v) params.set(k, v);
  });
  const s = params.toString();
  return s ? `/products?${s}` : "/products";
}

function Chip({ to, active, children }: { to: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={to}
      className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-bold transition ${
        active ? "border-navy-900 bg-navy-900 text-gold-400" : "border-navy-900/15 bg-white text-navy-900 hover:border-gold-500"
      }`}
    >
      {children}
    </Link>
  );
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const cat = categories.find((c) => c.id === sp.cat)?.id;
  const device = sp.device === "iphone" || sp.device === "android" ? (sp.device as Device) : undefined;
  const featured = sp.featured === "1";
  const sort = ["new", "price-asc", "price-desc"].includes(sp.sort ?? "") ? sp.sort : undefined;

  const nq = normalize(q);
  let list = products.filter((p) => {
    if (cat && p.category !== cat) return false;
    if (device && !p.devices.includes(device)) return false;
    if (featured && !p.featured) return false;
    if (nq) {
      const hay = normalize(`${p.name} ${p.brand ?? ""} ${brandKeywords(p.brand)} ${p.desc}`);
      return nq.split(" ").every((w) => hay.includes(w));
    }
    return true;
  });

  if (sort === "new") list = [...list].sort((a, b) => b.order - a.order);
  if (sort === "price-asc") list = [...list].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
  if (sort === "price-desc") list = [...list].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));

  const current: SP = { q: q || undefined, cat, device, featured: featured ? "1" : undefined, sort };
  const title = featured
    ? "المنتجات المميزة"
    : cat
      ? getCategory(cat)!.name
      : device
        ? deviceLabels[device]
        : "كل المنتجات";

  return (
    <div className="container-x py-8">
      <div className="mb-6">
        <BackButton />
      </div>
      <nav className="mb-3 text-xs text-slate-500" aria-label="مسار التنقل">
        <Link href="/" className="hover:text-navy-900">الرئيسية</Link> / <span className="text-navy-900">{title}</span>
      </nav>
      <h1 className="text-2xl font-black text-navy-900 sm:text-3xl">{title}</h1>

      <form action="/products" className="mt-5 flex gap-2" role="search">
        {cat && <input type="hidden" name="cat" value={cat} />}
        {device && <input type="hidden" name="device" value={device} />}
        {featured && <input type="hidden" name="featured" value="1" />}
        {sort && <input type="hidden" name="sort" value={sort} />}
        <input
          name="q"
          defaultValue={q}
          aria-label="بحث عن منتج بالاسم"
          placeholder="ابحث عن منتج بالاسم..."
          className="w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-sm outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-400/40"
        />
        <button className="btn btn-navy !px-5"><SearchIcon width={18} height={18} /> بحث</button>
      </form>

      <div className="mt-5 space-y-3">
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          <Chip to={href(current, { cat: undefined })} active={!cat}>كل الأقسام</Chip>
          {categories.map((c) => (
            <Chip key={c.id} to={href(current, { cat: c.id })} active={cat === c.id}>{c.name}</Chip>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          <Chip to={href(current, { device: undefined })} active={!device}>كل الأجهزة</Chip>
          <Chip to={href(current, { device: "iphone" })} active={device === "iphone"}>{deviceLabels.iphone}</Chip>
          <Chip to={href(current, { device: "android" })} active={device === "android"}>{deviceLabels.android}</Chip>
          <Chip to={href(current, { featured: featured ? undefined : "1" })} active={featured}>★ المميزة</Chip>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-bold text-slate-600">الترتيب:</span>
          <Chip to={href(current, { sort: undefined })} active={!sort}>الافتراضي</Chip>
          <Chip to={href(current, { sort: "new" })} active={sort === "new"}>الأحدث</Chip>
          <Chip to={href(current, { sort: "price-asc" })} active={sort === "price-asc"}>الأرخص</Chip>
          <Chip to={href(current, { sort: "price-desc" })} active={sort === "price-desc"}>الأغلى</Chip>
        </div>
      </div>

      <p className="mt-6 text-sm text-slate-600">
        {list.length} منتج{q && <> لنتائج البحث عن «<b>{q}</b>»</>}
      </p>

      {list.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-navy-900/20 bg-white p-12 text-center">
          <p className="text-lg font-bold text-navy-900">لا توجد منتجات مطابقة</p>
          <p className="mt-1 text-sm text-slate-600">جرّب كلمة بحث أخرى أو غيّر التصفية.</p>
          <Link href="/products" className="btn btn-gold mt-4">عرض كل المنتجات</Link>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p, i) => <ProductCard key={p.slug} product={p} priority={i < 4} />)}
        </div>
      )}
    </div>
  );
}
