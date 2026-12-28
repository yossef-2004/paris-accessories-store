import { site, whatsappLink } from "@/lib/site";
import { FacebookIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

export default function ContactSection() {
  return (
    <>
      <section id="location" className="container-x scroll-mt-40 pt-16">
        <h2 className="section-title">موقعنا في بغداد</h2>
        <p className="mt-2 text-slate-600">زورونا في بغداد أو افتحوا الموقع على الخريطة للوصول مباشرة.</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <div className="overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm lg:col-span-3">
            <iframe
              title="موقع باريس على الخريطة"
              src={site.mapEmbed}
              className="h-80 w-full border-0 lg:h-full lg:min-h-[22rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="flex flex-col justify-center gap-4 rounded-2xl bg-navy-900 p-6 text-white lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-400 text-navy-950">
                <PinIcon />
              </span>
              <div>
                <div className="text-sm text-white/70">العنوان</div>
                <div className="text-lg font-extrabold">{site.address}</div>
              </div>
            </div>
            <p className="text-sm leading-7 text-white/80">
              {site.name}. الموقع على الخريطة بالإحداثيات 33.342098, 44.393082.
            </p>
            <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              <PinIcon width={18} height={18} /> افتح الموقع على الخريطة
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="container-x scroll-mt-40 pt-16">
        <h2 className="section-title">تواصل معنا</h2>
        <p className="mt-2 text-slate-600">للاستفسار عن الأسعار والكميات أو لتأكيد طلبك، تواصل معنا بالطريقة الأنسب لك.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <a href={`tel:${site.phoneTel}`} className="group rounded-2xl border border-navy-900/10 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-navy-900 text-gold-400"><PhoneIcon width={26} height={26} /></span>
            <div className="mt-3 font-extrabold text-navy-900">اتصال هاتفي</div>
            <div dir="ltr" className="mt-1 text-lg font-black text-brand-red">{site.phoneDisplay}</div>
          </a>
          <a href={whatsappLink("مرحباً، أرغب بالاستفسار عن أسعار الجملة")} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-navy-900/10 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon width={28} height={28} /></span>
            <div className="mt-3 font-extrabold text-navy-900">واتساب</div>
            <div className="mt-1 text-sm text-slate-600">ابدأ المحادثة الآن</div>
          </a>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-navy-900/10 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#1877F2] text-white"><FacebookIcon width={26} height={26} /></span>
            <div className="mt-3 font-extrabold text-navy-900">فيسبوك</div>
            <div className="mt-1 text-sm text-slate-600">تابع صفحتنا لأحدث المنتجات</div>
          </a>
        </div>
      </section>
    </>
  );
}
