/** كتابات عربية شائعة لأسماء الماركات ليتمكن الزبون من البحث بالعربي. */
const brandAliases: Record<string, string> = {
  anker: "انكر أنكر",
  samsung: "سامسونك سامسونج",
  huawei: "هواوي",
  nokia: "نوكيا",
  gerlax: "جيرلاكس جيرلكس",
  gfuz: "جيفز جي اف يو زد",
  uam: "يو ايه ام",
  realme: "ريلمي",
  akg: "ايه كي جي",
  tugii: "توجي تاجي",
  bigpro: "بيغ برو بيك برو",
  ibray: "ايبراي",
  topdio: "توبديو",
  wuw: "واو",
  aw: "ايه دبليو",
  "vr box": "في ار بوكس نظاره",
};

export function brandKeywords(brand?: string) {
  return brand ? (brandAliases[brand.toLowerCase()] ?? "") : "";
}

/** توحيد النص العربي للبحث: إزالة التشكيل وتوحيد الألف والتاء المربوطة والياء. */
export function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/[ىئ]/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/\s+/g, " ")
    .trim();
}
