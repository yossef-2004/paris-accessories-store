import Image from "next/image";
import Link from "next/link";
import { formatPrice, getCategory, type Product } from "@/data/products";
import { whatsappLink } from "@/lib/site";
import AddToCartButton from "./AddToCartButton";
import { WhatsAppIcon } from "./icons";

export function inquiryMessage(p: Product) {
  return `مرحباً، أرغب بالاستفسار عن المنتج: ${p.name}${
    p.price ? ` (سعر الجملة ${formatPrice(p.price)})` : ""
  }`;
}

export default function ProductCard({ product: p, priority = false }: { product: Product; priority?: boolean }) {
  const cat = getCategory(p.category);
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/products/${p.slug}`} className="relative block aspect-square overflow-hidden bg-navy-100">
        <Image
          src={p.image}
          alt={p.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute start-2 top-2 rounded-full bg-navy-900/90 px-2.5 py-1 text-[11px] font-bold text-gold-400">
          متوفر للجملة
        </span>
        {p.featured && (
          <span className="absolute end-2 top-2 rounded-full bg-gold-400 px-2.5 py-1 text-[11px] font-black text-navy-950">
            ★ مميز
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <span className="text-[11px] font-bold text-gold-600">{cat?.short}</span>
        <h3 className="line-clamp-2 min-h-[2.8em] text-sm font-extrabold leading-snug text-navy-900 sm:text-base">
          <Link href={`/products/${p.slug}`} className="hover:text-brand-red">{p.name}</Link>
        </h3>
        <p className="line-clamp-2 text-xs leading-6 text-slate-600">{p.desc}</p>

        <div className="mt-auto pt-2">
          <div className="mb-3 flex items-baseline justify-between">
            <span className="text-[11px] font-semibold text-slate-500">سعر الجملة</span>
            <span className="text-base font-black text-brand-red sm:text-lg">{formatPrice(p.price)}</span>
          </div>
          <div className="flex gap-2">
            <AddToCartButton slug={p.slug} compact />
            <a
              href={whatsappLink(inquiryMessage(p))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`استفسار عن ${p.name} عبر واتساب`}
              className="btn btn-wa !px-3 !py-2"
            >
              <WhatsAppIcon width={20} height={20} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
