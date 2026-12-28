import { site, whatsappLink } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-4 start-4 z-50 flex flex-col gap-3">
      <a
        href={`tel:${site.phoneTel}`}
        aria-label="اتصل بنا"
        className="grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-gold-400 shadow-xl ring-2 ring-gold-400/60 transition hover:scale-110"
      >
        <PhoneIcon />
      </a>
      <a
        href={whatsappLink("مرحباً، أرغب بالاستفسار عن أسعار الجملة")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"
      >
        <WhatsAppIcon width={30} height={30} />
      </a>
    </div>
  );
}
