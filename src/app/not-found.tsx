import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <div className="text-6xl font-black text-gold-500">404</div>
      <h1 className="mt-2 text-2xl font-black text-navy-900">الصفحة غير موجودة</h1>
      <p className="mt-2 text-slate-600">الرابط الذي طلبته غير متوفر.</p>
      <div className="mt-5 flex justify-center gap-3">
        <Link href="/" className="btn btn-gold">الرئيسية</Link>
        <Link href="/products" className="btn btn-outline">المنتجات</Link>
      </div>
    </div>
  );
}
