import Link from "next/link";
import { categories } from "@/data/products";
import { site, whatsappLink } from "@/lib/site";
import { FacebookIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="mt-20 bg-navy-950 text-white/80">
      <div className="container-x grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 text-xl font-black text-navy-950">P</span>
            <span className="text-xl font-black text-gold-400">باريس</span>
          </div>
          <p className="mt-3 text-sm leading-7">{site.name} — {site.tagline}. أسعار جملة واضحة وطلب مباشر عبر واتساب.</p>
          <div className="mt-4 flex gap-2">
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="صفحتنا على فيسبوك" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-[#1877F2]">
              <FacebookIcon />
            </a>
            <a href={whatsappLink("مرحباً")} target="_blank" rel="noopener noreferrer" aria-label="واتساب" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-[#25D366]">
              <WhatsAppIcon />
            </a>
            <a href={`tel:${site.phoneTel}`} aria-label="اتصال" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-gold-500">
              <PhoneIcon />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-bold text-white">الأقسام</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/products?cat=${c.id}`} className="hover:text-gold-400">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-bold text-white">روابط سريعة</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/products" className="hover:text-gold-400">كل المنتجات</Link></li>
            <li><Link href="/products?featured=1" className="hover:text-gold-400">المنتجات المميزة</Link></li>
            <li><Link href="/offers" className="hover:text-gold-400">عروض وأسعار الجملة</Link></li>
            <li><Link href="/products?device=iphone" className="hover:text-gold-400">إكسسوارات الآيفون</Link></li>
            <li><Link href="/products?device=android" className="hover:text-gold-400">إكسسوارات أندرويد</Link></li>
            <li><Link href="/cart" className="hover:text-gold-400">سلة الطلبات</Link></li>
          </ul>
        </div>

        <div id="footer-contact">
          <h3 className="mb-3 font-bold text-white">تواصل معنا</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <PhoneIcon width={16} height={16} className="text-gold-400" />
              <a href={`tel:${site.phoneTel}`} dir="ltr" className="hover:text-gold-400">{site.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-2">
              <WhatsAppIcon width={16} height={16} className="text-[#25D366]" />
              <a href={whatsappLink("مرحباً، أرغب بالاستفسار")} target="_blank" rel="noopener noreferrer" className="hover:text-gold-400">راسلنا على واتساب</a>
            </li>
            <li className="flex items-center gap-2">
              <PinIcon width={16} height={16} className="text-gold-400" />
              <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="hover:text-gold-400">{site.address} — افتح الخريطة</a>
            </li>
            <li className="flex items-center gap-2">
              <FacebookIcon width={16} height={16} className="text-[#4c8dff]" />
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold-400">صفحتنا على فيسبوك</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {site.name} — جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
