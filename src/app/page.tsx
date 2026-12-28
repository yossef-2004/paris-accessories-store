import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import ProductCard from "@/components/ProductCard";
import { ArrowIcon, BoltIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import {
  categories,
  deviceLabels,
  featuredProducts,
  getProduct,
  latestProducts,
  productsByCategory,
  products,
  type CategoryId,
  type Device,
} from "@/data/products";
import { site, whatsappLink } from "@/lib/site";

const categoryImage: Record<CategoryId, string> = {
  chargers: "p012",
  cables: "p020",
  headphones: "p042",
  powerbank: "p024",
  "holders-car": "p037",
  "lighting-misc": "p009",
};

const deviceShowcase: Record<Device, string[]> = {
  iphone: ["p016", "p020", "p039"],
  android: ["p005", "p027", "p021"],
};

function SectionHead({ title, sub, href, label }: { title: string; sub?: string; href?: string; label?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="section-title">{title}</h2>
        {sub && <p className="mt-1 text-sm text-slate-600">{sub}</p>}
      </div>
      {href && (
        <Link href={href} className="flex items-center gap-1 text-sm font-bold text-navy-700 hover:text-brand-red">
          {label ?? "عرض الكل"} <ArrowIcon width={16} height={16} />
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  const featured = featuredProducts().slice(0, 8);
  const latest = latestProducts(8);
  const cheapest = [...products].filter((p) => p.price !== null).sort((a, b) => a.price! - b.price!).slice(0, 4);

  return (
    <>
      {/* البانر الرئيسي */}
      <section className="relative overflow-hidden bg-gradient-to-bl from-navy-950 via-navy-900 to-navy-700 text-white">
        <div className="container-x grid items-center gap-8 py-10 lg:grid-cols-2 lg:py-16">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/15 px-3 py-1 text-xs font-bold text-gold-400 ring-1 ring-gold-400/40">
              <BoltIcon width={14} height={14} /> بيع بالجملة — بغداد، العراق
            </span>
            <h1 className="mt-4 text-3xl font-black leading-[1.35] sm:text-4xl lg:text-5xl">
              <span className="text-gold-400">باريس</span> لتجارة اكسسوارات الموبايل جملة
            </h1>
            <p className="mt-4 max-w-xl text-base leading-8 text-white/80">
              شواحن، كيبلات، سماعات، باور بانك، حوامل وإكسسوارات سيارات من ماركات معروفة بأسعار الجملة. اختر منتجاتك وأرسل طلبك مباشرة عبر واتساب.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/products" className="btn btn-gold !px-6 !py-3 text-base">تصفح المنتجات</Link>
              <a href={whatsappLink("مرحباً، أرغب بالاستفسار عن أسعار الجملة")} target="_blank" rel="noopener noreferrer" className="btn btn-wa !px-6 !py-3 text-base">
                <WhatsAppIcon /> اطلب عبر واتساب
              </a>
              <a href={`tel:${site.phoneTel}`} className="btn border border-white/30 !px-6 !py-3 text-base text-white hover:bg-white/10">
                <PhoneIcon /> <span dir="ltr">{site.phoneDisplay}</span>
              </a>
            </div>
            <dl className="mt-8 grid max-w-md grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-white/10 p-3">
                <dt className="text-xs text-white/70">منتج</dt>
                <dd className="text-2xl font-black text-gold-400">{products.length}</dd>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <dt className="text-xs text-white/70">قسم</dt>
                <dd className="text-2xl font-black text-gold-400">{categories.length}</dd>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <dt className="text-xs text-white/70">طلب سريع</dt>
                <dd className="text-2xl font-black text-gold-400">واتساب</dd>
              </div>
            </dl>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-gold-400/20 blur-2xl" />
            <Image
              src="/hero.jpg"
              alt="باريس اكسسوارات موبايل جملة — سماعات، شواحن، كيبلات وحوامل"
              width={1600}
              height={891}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="relative w-full rounded-3xl border-2 border-gold-400/50 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* الأقسام */}
      <section className="container-x pt-14" id="categories">
        <SectionHead title="تسوّق حسب القسم" sub="اختر القسم للوصول السريع إلى المنتجات" href="/products" label="كل المنتجات" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/products?cat=${c.id}`}
              className="group relative overflow-hidden rounded-2xl border border-navy-900/10 bg-navy-900 shadow-sm"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={`/products/${categoryImage[c.id]}.jpg`}
                  alt={c.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover opacity-90 transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-4">
                <div className="text-sm font-black leading-snug sm:text-lg">{c.name}</div>
                <div className="text-xs text-gold-400">{productsByCategory(c.id).length} منتج ←</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* المميزة */}
      <section className="container-x pt-16" id="featured">
        <SectionHead title="المنتجات المميزة" sub="مختارات من أفضل منتجاتنا طلباً" href="/products?featured=1" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* أحدث المنتجات */}
      <section className="container-x scroll-mt-40 pt-16" id="latest">
        <SectionHead title="أحدث المنتجات" sub="آخر المنتجات المضافة إلى قائمتنا" href="/products?sort=new" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {latest.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* عروض الجملة */}
      <section className="mt-16 bg-gradient-to-l from-navy-900 to-navy-800 py-12 text-white" id="offers">
        <div className="container-x">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold text-gold-400 sm:text-3xl">عروض وأسعار الجملة</h2>
              <p className="mt-1 text-sm text-white/75">أسعار الجملة مكتوبة بوضوح على كل منتج — اطلع على القائمة الكاملة.</p>
            </div>
            <Link href="/offers" className="btn btn-gold">قائمة أسعار الجملة الكاملة</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {cheapest.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* حسب الجهاز */}
      <section className="container-x pt-16">
        <SectionHead title="إكسسوارات حسب نوع الجهاز" />
        <div className="grid gap-5 md:grid-cols-2">
          {(Object.keys(deviceLabels) as Device[]).map((d) => (
            <div key={d} className="rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-navy-900">{deviceLabels[d]}</h3>
                <Link href={`/products?device=${d}`} className="text-sm font-bold text-brand-red hover:underline">
                  عرض الكل ({products.filter((p) => p.devices.includes(d)).length})
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {deviceShowcase[d].map((slug) => {
                  const p = getProduct(slug)!;
                  return (
                    <Link key={slug} href={`/products/${slug}`} className="group block overflow-hidden rounded-xl border border-navy-900/10">
                      <div className="relative aspect-square">
                        <Image src={p.image} alt={p.name} fill sizes="(max-width: 768px) 30vw, 15vw" className="object-cover transition duration-500 group-hover:scale-105" />
                      </div>
                      <div className="line-clamp-1 bg-navy-50 px-2 py-1.5 text-[11px] font-bold text-navy-900 sm:text-xs">{p.name}</div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* لماذا باريس */}
      <section className="container-x pt-16">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: "أسعار جملة واضحة", d: "سعر الجملة ظاهر على كل منتج بدون تعقيد." },
            { t: "ماركات متنوعة", d: "UAM وAnker وGERLAX وTUGII وBIGPRO وغيرها من الماركات." },
            { t: "طلب سريع عبر واتساب", d: "أضف منتجاتك للسلة وأرسل الطلب بكميات محددة بضغطة واحدة." },
          ].map((f) => (
            <div key={f.t} className="rounded-2xl border border-gold-500/40 bg-white p-6 shadow-sm">
              <div className="mb-3 grid h-11 w-11 place-items-center rounded-full bg-navy-900 text-gold-400"><BoltIcon /></div>
              <h3 className="font-extrabold text-navy-900">{f.t}</h3>
              <p className="mt-1 text-sm leading-7 text-slate-600">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <ContactSection />
    </>
  );
}
