// بيانات المنتجات مأخوذة من صور النشاط الفعلية (مجلد Google Drive).
// الأسعار هي أسعار الجملة المكتوبة على صورة كل منتج بالدينار العراقي.

export type CategoryId =
  | "chargers"
  | "cables"
  | "headphones"
  | "powerbank"
  | "holders-car"
  | "lighting-misc";

export type Device = "iphone" | "android";

export type Category = {
  id: CategoryId;
  name: string;
  short: string;
};

export const categories: Category[] = [
  { id: "chargers", name: "الشواحن ورؤوس الشحن", short: "شواحن" },
  { id: "cables", name: "الكيبلات والتوصيلات", short: "كيبلات" },
  { id: "headphones", name: "السماعات", short: "سماعات" },
  { id: "powerbank", name: "الباور بانك", short: "باور بانك" },
  {
    id: "holders-car",
    name: "حوامل الموبايل وإكسسوارات السيارات",
    short: "حوامل وسيارة",
  },
  {
    id: "lighting-misc",
    name: "رنك لايت وتصوير ومنوعات",
    short: "رنك لايت ومنوعات",
  },
];

export const deviceLabels: Record<Device, string> = {
  iphone: "إكسسوارات الآيفون",
  android: "إكسسوارات أجهزة أندرويد",
};

export type Product = {
  slug: string;
  name: string;
  brand?: string;
  desc: string;
  features: string[];
  price: number | null; // سعر الجملة بالدينار العراقي
  category: CategoryId;
  devices: Device[];
  featured?: boolean;
  image: string;
  /** رقم الملف الأصلي في مجلد الصور (للترتيب: الأعلى = الأحدث) */
  order: number;
};

type Raw = Omit<Product, "slug" | "image" | "order" | "devices"> & {
  n: number;
  devices?: Device[];
};

const raw: Raw[] = [
  {
    n: 2,
    name: "سماعة سامسونك تايبسي فل",
    brand: "Samsung",
    desc: "سماعة تايبسي بجودة صوت عالية ومايكروفون، متوفرة بلونين.",
    features: ["منفذ Type-C", "متوفر بلونين: أسود وأبيض", "صوت نقي ومايكروفون مدمج"],
    price: 1750,
    category: "headphones",
    devices: ["android"],
  },
  {
    n: 3,
    name: "سماعة AKG تايبسي فل",
    brand: "AKG",
    desc: "سماعة AKG بمنفذ Type-C مع مايكروفون وصوت واضح.",
    features: ["منفذ Type-C", "مايكروفون مدمج", "صوت نقي وعالي الجودة"],
    price: 1500,
    category: "headphones",
    devices: ["android"],
  },
  {
    n: 4,
    name: "سماعة سلكية Type-C فل مباشر",
    desc: "سماعة بتوصيل مباشر Type-C مع أزرار تحكم بالمكالمات والصوت.",
    features: [
      "منفذ Type-C مباشر",
      "مايكروفون مدمج",
      "أزرار تحكم بالمكالمات والصوت",
      "جودة أصلية",
    ],
    price: 1500,
    category: "headphones",
    devices: ["android"],
  },
  {
    n: 5,
    name: "راس شحن 67W",
    desc: "راس شحن سريع بقدرة 67 واط يدعم الشحن السريع.",
    features: ["قدرة 67W", "يدعم الشحن السريع", "أصلي"],
    price: 2500,
    category: "chargers",
    devices: ["android"],
    featured: true,
  },
  {
    n: 6,
    name: "راس شحن 120 واط PD + QC3.0",
    desc: "راس شحن قوي بمخرجين: PD و USB مع حماية متعددة.",
    features: ["قدرة 120W", "مخرج PD ومخرج USB", "حماية متعددة", "شحن سريع"],
    price: 2500,
    category: "chargers",
    devices: ["iphone", "android"],
  },
  {
    n: 7,
    name: "رنك لايت 36 مع ستاند 2 متر",
    desc: "رنك لايت للتصوير والبث المباشر بثلاث ألوان إضاءة مع ستاند بطول 2 متر.",
    features: [
      "حجم 36",
      "3 ألوان إضاءة",
      "مع ستاند خاص بطول 2 متر",
      "مناسب للتصوير وصناعة المحتوى",
    ],
    price: 13000,
    category: "lighting-misc",
    featured: true,
  },
  {
    n: 8,
    name: "رنك لايت 12 بوصة مع ستاند",
    desc: "رنك لايت 12 بوصة بثلاث درجات إضاءة مع ستاند بطول 2 متر.",
    features: ["حجم 12 بوصة", "3 ألوان إضاءة", "3 درجات إضاءة", "مع ستاند بطول 2 متر"],
    price: 9000,
    category: "lighting-misc",
  },
  {
    n: 9,
    name: "سبيكر رجل فضاء بالإضاءة",
    desc: "سبيكر بلوتوث بشكل رجل فضاء كبير الحجم مع إضاءة RGB.",
    features: ["بلوتوث", "قارئ كارت TF", "منفذ فلاش USB", "إضاءة RGB"],
    price: 13000,
    category: "lighting-misc",
    featured: true,
  },
  {
    n: 10,
    name: "راس شحن 150W متعدد المنافذ",
    desc: "راس شحن سريع متعدد المنافذ (USB و PD) بقدرة عالية وضمان سنة كاملة.",
    features: ["قدرة 150W", "4 منافذ USB و2 منفذ PD", "أصلي بضمان سنة كاملة"],
    price: 6000,
    category: "chargers",
    devices: ["iphone", "android"],
    featured: true,
  },
  {
    n: 11,
    name: "شاحن سريع GFUZ منفذين",
    brand: "GFUZ",
    desc: "شاحن سريع بمنفذين USB متوافق مع الآيفون والسامسونك والتايبسي.",
    features: ["منفذين USB", "متوافق مع آيفون وسامسونك وType-C", "شحن سريع وآمن"],
    price: 3000,
    category: "chargers",
    devices: ["iphone", "android"],
  },
  {
    n: 12,
    name: "شاحن GERLAX أصلي 45W",
    brand: "GERLAX",
    desc: "شاحن GaN بقدرة 45 واط يدعم الشحن السريع مع ضمان سنة واحدة.",
    features: [
      "منفذ Type-C (PD 45W)",
      "منفذ USB-A (QC3.0)",
      "متوافق مع الهواتف والتابلت",
      "ضمان سنة واحدة",
    ],
    price: 9000,
    category: "chargers",
    devices: ["iphone", "android"],
    featured: true,
  },
  {
    n: 13,
    name: "شاحن نوكيا أصلي 3Pin",
    brand: "Nokia",
    desc: "شاحن نوكيا أصلي للاستخدام المنزلي بشحن سريع وآمن.",
    features: ["أصلي", "شحن سريع وآمن", "مناسب للاستخدام المنزلي"],
    price: 1500,
    category: "chargers",
  },
  {
    n: 14,
    name: "شاحن سريع USB + PD",
    desc: "شاحن سريع بمنفذ USB ومنفذ PD متوافق مع الآيفون والسامسونك والتابلت.",
    features: ["شحن سريع", "منفذ USB ومنفذ PD", "متوافق مع آيفون وسامسونك وتابلت"],
    price: 2000,
    category: "chargers",
    devices: ["iphone", "android"],
  },
  {
    n: 15,
    name: "رنك لايت YM200 منضدي ومكتبي",
    brand: "YM200",
    desc: "رنك لايت قابل لإعادة الشحن للتصوير الاحترافي، بثلاثة ألوان إضاءة.",
    features: ["قابل لإعادة الشحن", "3 ألوان إضاءة", "منفذ Type-C", "تحكم بالإضاءة"],
    price: 12000,
    category: "lighting-misc",
  },
  {
    n: 16,
    name: "سماعة آيفون مباشرة (EarPods)",
    desc: "سماعة آيفون أصلية بتوصيل مباشر، متوفرة بنسخة آيفون ونسخة تايبسي.",
    features: [
      "أصلية 100%",
      "متوفرة: آيفون (Lightning) وتايبسي (Type-C)",
      "صوت نقي ومايكروفون مدمج",
    ],
    price: 3000,
    category: "headphones",
    devices: ["iphone", "android"],
    featured: true,
  },
  {
    n: 17,
    name: "كيبل UAM أصلي 6A",
    brand: "UAM",
    desc: "كيبل شحن UAM متوفر بجميع الأشكال: آيفون، تايبسي، ومايكرو.",
    features: ["متوفر: Lightning / Type-C / Micro", "شحن سريع 6A", "طول 1 متر"],
    price: 1500,
    category: "cables",
    devices: ["iphone", "android"],
  },
  {
    n: 18,
    name: "سماعة تايبسي WUW R179",
    brand: "WUW",
    desc: "سماعة بتوصيل Type-C مباشر مع مايكروفون وصوت قوي ونقي.",
    features: ["Type-C مباشر", "مايكروفون مدمج", "صوت قوي ونقي", "أصلية"],
    price: 2500,
    category: "headphones",
    devices: ["android"],
  },
  {
    n: 19,
    name: "شاحن GERLAX 120 واط",
    brand: "GERLAX",
    desc: "شاحن أصلي بقدرة فائقة 120 واط مع كيبل Type-C وضمان سنة من الوكالة.",
    features: ["قدرة فائقة 120W", "منفذ Type-C", "ضمان سنة من الوكالة"],
    price: 4000,
    category: "chargers",
    devices: ["android"],
  },
  {
    n: 20,
    name: "كيبل آيفون GERLAX بشاشة عداد الشحن",
    brand: "GERLAX",
    desc: "كيبل آيفون بشاشة رقمية تعرض قدرة الشحن، بسلك محدول متين.",
    features: [
      "شاشة رقمية لعرض قدرة الشحن",
      "قدرة 30W",
      "سلك محدول متين",
      "متوافق مع أجهزة iPhone",
    ],
    price: 4000,
    category: "cables",
    devices: ["iphone"],
    featured: true,
  },
  {
    n: 21,
    name: "كيبل تايبسي كتان BIGPRO 160 واط",
    brand: "BIGPRO",
    desc: "كيبل Type-C محدول (نايلون) بقدرة شحن عالية 160 واط.",
    features: ["قدرة الشحن 160W", "Type-C", "كيبل كتان محدول", "متين وعالي الجودة"],
    price: 2500,
    category: "cables",
    devices: ["android"],
  },
  {
    n: 22,
    name: "سماعة آيفون AW الأصلية",
    brand: "AW",
    desc: "سماعة آيفون من ماركة AW مع مايكروفون وجودة صوت عالية.",
    features: ["مايكروفون مدمج", "الرد وإنهاء المكالمات", "جودة صوت عالية", "متوافقة مع iPhone"],
    price: 3000,
    category: "headphones",
    devices: ["iphone"],
  },
  {
    n: 23,
    name: "باور بنك UAM أصلي 50000 أمبير",
    brand: "UAM",
    desc: "باور بنك بسعة ضخمة 50000 أمبير مع كيبلات مدمجة وإضاءة LED.",
    features: [
      "سعة 50000 أمبير",
      "كيبلات مدمجة (Type-C / iPhone / Micro)",
      "شحن سريع PD 22.5W",
      "شاشة رقمية ولايت كبير",
    ],
    price: 47000,
    category: "powerbank",
    devices: ["iphone", "android"],
    featured: true,
  },
  {
    n: 24,
    name: "باور بنك TUGII أصلي 40000 mAh",
    brand: "TUGII",
    desc: "باور بنك بسعة ضخمة 40000 mAh يدعم الشحن السريع 22.5 واط.",
    features: ["سعة 40000mAh", "شحن سريع 22.5W", "شاشة LED", "ضمان أصلي 100%"],
    price: 35000,
    category: "powerbank",
    devices: ["iphone", "android"],
    featured: true,
  },
  {
    n: 25,
    name: "كيبل Anker الأصلي",
    brand: "Anker",
    desc: "كيبل Anker أصلي متوفر لآيفون (Lightning) ولأجهزة Type-C، طول 0.9 متر.",
    features: ["متوفر Lightning أو Type-C إلى USB-A", "شحن سريع وآمن", "طول 0.9 متر"],
    price: 1500,
    category: "cables",
    devices: ["iphone", "android"],
  },
  {
    n: 26,
    name: "استاند آيباد معدني أصلي قابل للدوران 360°",
    brand: "Paris",
    desc: "استاند معدني (ألمنيوم) قابل للطي والتعديل، مناسب لجميع الأجهزة اللوحية والهواتف.",
    features: ["قابل للدوران 360°", "معدن أصلي", "قابل للطي وسهل الحمل", "مناسب لمعظم الأجهزة"],
    price: 4000,
    category: "holders-car",
  },
  {
    n: 27,
    name: "سماعة تايبسي realme أصلية",
    brand: "realme",
    desc: "سماعة realme Buds Classic بمنفذ Type-C وتصميم مريح وخفيف.",
    features: ["Type-C", "صوت نقي وعالي الجودة", "تصميم مريح وخفيف", "ضمان سنة وكالة"],
    price: 3000,
    category: "headphones",
    devices: ["android"],
  },
  {
    n: 28,
    name: "إيربود شاشة رقمية M10 - M19",
    desc: "سماعات بلوتوث V5.3 بعلبة شحن مع شاشة رقمية تعرض نسبة الشحن.",
    features: ["بلوتوث V5.3", "شاشة رقمية لنسبة الشحن", "تحكم باللمس", "علبة شحن (باور بانك)"],
    price: 3000,
    category: "headphones",
    devices: ["iphone", "android"],
  },
  {
    n: 29,
    name: "استاند مكتبي للهاتف قوي وثابت",
    brand: "Paris",
    desc: "استاند مكتبي قابل لتعديل الارتفاع والزاوية، متوفر باللون الأسود.",
    features: ["تثبيت قوي ومتين", "قابل لتعديل الارتفاع", "قاعدة ثابتة", "اللون: أسود"],
    price: 1250,
    category: "holders-car",
  },
  {
    n: 30,
    name: "شاحن ibray سريع 120W",
    brand: "ibray",
    desc: "شاحن سفر فائق السرعة بقدرة 120 واط وثلاثة مخارج.",
    features: ["قوة 120W", "3 مخارج", "شحن سريع", "ضمان 12 شهراً"],
    price: 5000,
    category: "chargers",
    devices: ["android"],
  },
  {
    n: 31,
    name: "استاند تصوير شامل (Video-Making Kit)",
    desc: "طقم تصوير متكامل: حامل مرن (ترايبود)، إضاءة LED، مايكروفون وريموت تحكم.",
    features: ["حامل مرن (ترايبود)", "إضاءة LED", "مايكروفون خارجي", "ريموت تحكم"],
    price: 5000,
    category: "lighting-misc",
  },
  {
    n: 32,
    name: "سماعة تايبسي AW الأصلية",
    brand: "AW",
    desc: "سماعة ستيريو من ماركة AW بمنفذ Type-C مع مايكروفون.",
    features: ["منفذ Type-C", "مايكروفون مدمج", "الرد وإنهاء المكالمات", "جودة صوت عالية"],
    price: 3000,
    category: "headphones",
    devices: ["android"],
  },
  {
    n: 33,
    name: "كيبل UAM PD أصلي 35 واط",
    brand: "UAM",
    desc: "كيبل Type-C إلى Lightning يدعم الشحن السريع PD حتى 35 واط.",
    features: ["PD 35W", "نقل البيانات", "سيليكون متين", "طول 1 متر"],
    price: 2000,
    category: "cables",
    devices: ["iphone"],
  },
  {
    n: 34,
    name: "كيبل UAM أصلي USB إلى Micro",
    brand: "UAM",
    desc: "كيبل شحن UAM بقدرة 3.0A، متوفر لأجهزة Micro وType-C وآيفون.",
    features: ["شحن سريع 3.0A", "نقل البيانات", "طول 1 متر", "متوفر لأنواع متعددة"],
    price: 1500,
    category: "cables",
    devices: ["android"],
  },
  {
    n: 35,
    name: "سماعة هواوي تايبسي مباشر",
    brand: "Huawei",
    desc: "سماعة Huawei Classic Earphones بمنفذ Type-C مع ضمان سنة.",
    features: ["Type-C", "صوت نقي عالي الجودة", "مايكروفون مدمج", "ضمان سنة"],
    price: 3500,
    category: "headphones",
    devices: ["android"],
  },
  {
    n: 36,
    name: "كيبل شحن سريع BIGPRO 100W (2 في 1)",
    brand: "BIGPRO",
    desc: "كيبل 2 في 1 بقدرة 100 واط يدعم شحن الآيفون والتايبسي.",
    features: ["قدرة 100W", "آيفون حتى 35W", "تايبسي حتى 65W", "شحن ونقل بيانات"],
    price: 4000,
    category: "cables",
    devices: ["iphone", "android"],
  },
  {
    n: 37,
    name: "شاحن سيارة MP3 متعدد الوظائف 5 في 1",
    desc: "شاحن سيارة ببلوتوث وMP3 وإضاءة، يدعم الشحن السريع ومتعدد الوظائف.",
    features: ["5 في 1", "كيبلات تايبسي وآيفون", "شحن سريع 120W", "تشغيل الموسيقى والرد على المكالمات"],
    price: 9000,
    category: "holders-car",
    devices: ["iphone", "android"],
    featured: true,
  },
  {
    n: 38,
    name: "سماعة بلوتوث P47 Wireless",
    brand: "P47",
    desc: "سماعة رأس لاسلكية بتصميم قابل للطي، متوفرة بعدة ألوان.",
    features: ["بلوتوث 5.0", "دعم بطاقة TF وراديو FM", "مايكروفون للمكالمات", "بطارية قابلة للشحن"],
    price: 3000,
    category: "headphones",
    devices: ["iphone", "android"],
  },
  {
    n: 39,
    name: "TOPDIO سماعة + كيبل لآيفون 17 Pro Max",
    brand: "TOPDIO",
    desc: "طقم سماعة وكيبل شحن ونقل بيانات، مناسب لآيفون 17 Pro Max.",
    features: ["سماعة بصوت نقي", "كيبل شحن ونقل بيانات", "مناسب لآيفون 17 Pro Max"],
    price: 3000,
    category: "headphones",
    devices: ["iphone"],
  },
  {
    n: 40,
    name: "نضارة VR Box للواقع الافتراضي",
    brand: "VR BOX",
    desc: "نضارة واقع افتراضي لمشاهدة الأفلام وتجربة الألعاب بتقنية ثلاثية الأبعاد.",
    features: ["محتوى ثلاثي الأبعاد", "تجربة ألعاب واقعية", "مشاهدة أفلام بتقنية VR"],
    price: 4500,
    category: "lighting-misc",
  },
  {
    n: 41,
    name: "باور بنك TUGII أصلي 20000 mAh",
    brand: "TUGII",
    desc: "باور بنك 20000 mAh بكيبلات مدمجة يدعم الشحن السريع 22.5 واط.",
    features: ["سعة 20000mAh", "كيبلات مدمجة Type-C وLightning", "شحن سريع 22.5W", "شاشة LED"],
    price: 20000,
    category: "powerbank",
    devices: ["iphone", "android"],
  },
  {
    n: 42,
    name: "إيربود برو سامسونك Air-R03",
    brand: "Samsung",
    desc: "سماعة لاسلكية بلوتوث V5.0 مع غطاء حماية سيليكون متوفر بعدة ألوان.",
    features: ["بلوتوث V5.0", "تحكم باللمس", "مايكروفون مدمج", "مع حافظة (كفر سيليكون)"],
    price: 3500,
    category: "headphones",
    devices: ["iphone", "android"],
    featured: true,
  },
  {
    n: 43,
    name: "شاحن GERLAX أصلي 33 واط",
    brand: "GERLAX",
    desc: "شاحن سريع 33 واط مع كيبل، مناسب للآيفون والكالكسي والتايبسي.",
    features: ["قدرة 33W", "QC3.0 شحن سريع", "ضمان سنة", "مع كيبل"],
    price: 3500,
    category: "chargers",
    devices: ["iphone", "android"],
  },
  {
    n: 44,
    name: "شاحن ibray سريع 35W PD",
    brand: "ibray",
    desc: "شاحن PD سريع 35 واط مع كيبل Type-C إلى Type-C، ضمان سنة.",
    features: ["شحن سريع PD", "منفذين USB-C + PD", "ضمان سنة واحدة", "مع كيبل Type-C إلى Type-C"],
    price: 4000,
    category: "chargers",
    devices: ["android"],
  },
  {
    n: 45,
    name: "كيبل GFUZ تايبسي إلى آيفون بشاشة",
    brand: "GFUZ",
    desc: "كيبل Type-C إلى Lightning 30 واط بشاشة رقمية وإضاءة.",
    features: ["شاشة رقمية", "شحن سريع 30W", "سلك محدول متين", "ضمان سنة"],
    price: 3500,
    category: "cables",
    devices: ["iphone"],
  },
  {
    n: 46,
    name: "شاحن سيارة UAM",
    brand: "UAM",
    desc: "شاحن سيارة بمنفذين USB وتصميم شفاف، مناسب لجميع السيارات.",
    features: ["منفذين USB", "شحن سريع 2.4A", "مناسب لجميع السيارات", "أصلي 100%"],
    price: 3500,
    category: "holders-car",
    devices: ["iphone", "android"],
  },
  {
    n: 47,
    name: "سماعة تايبسي GFUZ",
    brand: "GFUZ",
    desc: "سماعات GFUZ Type-C بصوت HiFi وعزل للضوضاء مع مايكروفون مدمج.",
    features: ["Type-C", "صوت نقي HiFi", "مايكروفون مدمج", "عزل الضوضاء"],
    price: 2500,
    category: "headphones",
    devices: ["android"],
  },
  {
    n: 48,
    name: "باور بنك UAM أصلي 30000 أمبير",
    brand: "UAM",
    desc: "باور بنك 30000 أمبير بكيبلات مدمجة ولايت كبير ويدعم PD 22.5 واط.",
    features: ["سعة 30000 أمبير", "كيبل مدمج Type-C + iPhone", "شحن فائق السرعة 22.5W", "لايت كبير"],
    price: 30000,
    category: "powerbank",
    devices: ["iphone", "android"],
  },
  {
    n: 49,
    name: "باور بنك RS أصلي 30000 mAh",
    brand: "RS",
    desc: "باور بنك سعة حقيقية 30000 mAh بكيبلين مدمجين وشحن سريع.",
    features: ["سعة حقيقية 30000mAh", "كيبلان مدمجان Type-C + Lightning", "22.5W", "شاشة LED"],
    price: 22000,
    category: "powerbank",
    devices: ["iphone", "android"],
    featured: true,
  },
  {
    n: 50,
    name: "باور بنك UAM أصلي 20000 أمبير",
    brand: "UAM",
    desc: "باور بنك 20000 أمبير بكيبل مدمج ومخرجين USB وشاشة رقمية.",
    features: ["سعة 20000 أمبير", "كيبل مدمج Type-C + iPhone", "مخرجان USB", "شاشة رقمية"],
    price: 18000,
    category: "powerbank",
    devices: ["iphone", "android"],
  },
];

const pad = (n: number) => String(n).padStart(3, "0");

export const products: Product[] = raw
  .map(({ n, devices, ...p }) => ({
    ...p,
    devices: devices ?? [],
    slug: `p${pad(n)}`,
    image: `/products/p${pad(n)}.jpg`,
    order: n,
  }))
  .sort((a, b) => a.order - b.order);

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getCategory(id: string) {
  return categories.find((c) => c.id === id);
}

export function productsByCategory(id: CategoryId) {
  return products.filter((p) => p.category === id);
}

export function latestProducts(count = 8) {
  return [...products].sort((a, b) => b.order - a.order).slice(0, count);
}

export function featuredProducts() {
  return products.filter((p) => p.featured);
}

export function formatPrice(price: number | null) {
  if (price === null) return "السعر عند الطلب";
  return `${price.toLocaleString("en-US")} د.ع`;
}
