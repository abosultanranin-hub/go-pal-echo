export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  categorySlug: string;
  image: string;
  description: string;
}

export const categories = [
  { name: "أجهزة رياضية", slug: "machines", count: 41 },
  { name: "أدوات رياضية", slug: "tools", count: 91 },
  { name: "الأوزان الرياضية", slug: "weights", count: 28 },
  { name: "الفنون القتالية", slug: "martial-arts", count: 20 },
  { name: "ملحقات رياضية", slug: "accessories", count: 89 },
  { name: "منتجات مميزة", slug: "featured", count: 6 },
];

// بكجات - عروض خاصة
export const specialOffers: Product[] = [
  { id: 101, name: "بكج رياضي 1", price: 100, originalPrice: 150, category: "عروض خاصة", categorySlug: "offers", image: "https://picsum.photos/300/300?random=101", description: "بكج رياضي يحتوي على مجموعة أدوات رياضية متنوعة" },
  { id: 102, name: "بكج رياضي 2", price: 100, originalPrice: 150, category: "عروض خاصة", categorySlug: "offers", image: "https://picsum.photos/300/300?random=102", description: "بكج رياضي يحتوي على مجموعة أدوات رياضية متنوعة" },
  { id: 103, name: "بكج رياضي 3", price: 120, originalPrice: 170, category: "عروض خاصة", categorySlug: "offers", image: "https://picsum.photos/300/300?random=103", description: "بكج رياضي يحتوي على مجموعة أدوات رياضية متنوعة" },
  { id: 104, name: "بكج رياضي 4", price: 130, originalPrice: 190, category: "عروض خاصة", categorySlug: "offers", image: "https://picsum.photos/300/300?random=104", description: "بكج رياضي يحتوي على مجموعة أدوات رياضية متنوعة" },
  { id: 105, name: "بكج رياضي 5", price: 130, originalPrice: 200, category: "عروض خاصة", categorySlug: "offers", image: "https://picsum.photos/300/300?random=105", description: "بكج رياضي يحتوي على مجموعة أدوات رياضية متنوعة" },
  { id: 106, name: "بكج رياضي 6", price: 100, originalPrice: 150, category: "عروض خاصة", categorySlug: "offers", image: "https://picsum.photos/300/300?random=106", description: "بكج رياضي يحتوي على مجموعة أدوات رياضية متنوعة" },
];

// منتجات مميزة
export const featuredProducts: Product[] = [
  { id: 201, name: "ميزان قياس الدهون والجسم bluetooth", price: 80, originalPrice: 150, category: "منتجات مميزة", categorySlug: "featured", image: "https://picsum.photos/300/300?random=201", description: "ميزان ذكي لقياس نسبة الدهون والعضلات والماء في الجسم مع اتصال بلوتوث" },
  { id: 202, name: "مطرة ماء رياضية space", price: 15, originalPrice: 30, category: "منتجات مميزة", categorySlug: "featured", image: "https://picsum.photos/300/300?random=202", description: "مطرة رياضية سعة كبيرة مع علامات الوقت" },
  { id: 203, name: "ميزان الوجبات الغذائية", price: 60, originalPrice: 75, category: "منتجات مميزة", categorySlug: "featured", image: "https://picsum.photos/300/300?random=203", description: "ميزان رقمي لقياس الوجبات الغذائية بدقة عالية" },
  { id: 204, name: "بسكليت رياضي (وزن 27 كيلو)", price: 600, originalPrice: 900, category: "منتجات مميزة", categorySlug: "featured", image: "https://picsum.photos/300/300?random=204", description: "بسكليت رياضي ثابت بوزن 27 كيلو للتمارين المنزلية" },
  { id: 205, name: "عقلة باب Pull-Up", price: 50, category: "منتجات مميزة", categorySlug: "featured", image: "https://picsum.photos/300/300?random=205", description: "عقلة باب متينة لتمارين السحب والتعليق" },
  { id: 206, name: "خلاط بروتين وفاكهة 380 مل", price: 60, originalPrice: 100, category: "منتجات مميزة", categorySlug: "featured", image: "https://picsum.photos/300/300?random=206", description: "خلاط كهربائي محمول لتحضير مشروبات البروتين والعصائر" },
];

// أدوات رياضية
export const sportsTools: Product[] = [
  { id: 301, name: "طقم مقبض يد", price: 15, category: "أدوات رياضية", categorySlug: "tools", image: "https://picsum.photos/300/300?random=301", description: "طقم مقبض يد لتقوية عضلات اليد والأصابع" },
  { id: 302, name: "طقم مقبض يد 4in1", price: 20, category: "أدوات رياضية", categorySlug: "tools", image: "https://picsum.photos/300/300?random=302", description: "طقم مقبض يد 4 في 1 متعدد الاستخدامات" },
  { id: 303, name: "عصا تدريب وتقوية الذراع", price: 90, category: "أدوات رياضية", categorySlug: "tools", image: "https://picsum.photos/300/300?random=303", description: "عصا تدريب مرنة لتقوية عضلات الذراع والكتف" },
  { id: 304, name: "طقم مقبض يد 7in1", price: 120, category: "أدوات رياضية", categorySlug: "tools", image: "https://picsum.photos/300/300?random=304", description: "طقم مقبض يد 7 في 1 شامل لتقوية اليد" },
  { id: 305, name: "واقي رأس تايكوندو", price: 100, category: "أدوات رياضية", categorySlug: "tools", image: "https://picsum.photos/300/300?random=305", description: "واقي رأس احترافي لرياضة التايكوندو" },
  { id: 306, name: "باند مقاومة مفتوح", price: 20, category: "أدوات رياضية", categorySlug: "tools", image: "https://picsum.photos/300/300?random=306", description: "باند مقاومة مفتوح لتمارين المقاومة والتمدد" },
];

// أجهزة رياضية
export const sportsMachines: Product[] = [
  { id: 401, name: "جهاز مشي York Universe", price: 4200, originalPrice: 6500, category: "أجهزة رياضية", categorySlug: "machines", image: "https://picsum.photos/300/300?random=401", description: "جهاز مشي كهربائي من يورك يونيفرس بمواصفات عالية" },
  { id: 402, name: "طاولة Kick soccer", price: 1500, category: "أجهزة رياضية", categorySlug: "machines", image: "https://picsum.photos/300/300?random=402", description: "طاولة كرة قدم للترفيه العائلي" },
  { id: 403, name: "طاولة Folding pool", price: 750, category: "أجهزة رياضية", categorySlug: "machines", image: "https://picsum.photos/300/300?random=403", description: "طاولة بلياردو قابلة للطي" },
  { id: 404, name: "طاولة 4in1 متعددة الالعاب", price: 1000, category: "أجهزة رياضية", categorySlug: "machines", image: "https://picsum.photos/300/300?random=404", description: "طاولة ألعاب 4 في 1 متعددة الاستخدامات" },
  { id: 405, name: "جهاز Lat pull down", price: 1100, category: "أجهزة رياضية", categorySlug: "machines", image: "https://picsum.photos/300/300?random=405", description: "جهاز سحب علوي لتقوية عضلات الظهر" },
  { id: 406, name: "جهاز Squat rack", price: 2200, category: "أجهزة رياضية", categorySlug: "machines", image: "https://picsum.photos/300/300?random=406", description: "رف سكوات احترافي للتمارين الثقيلة" },
];

// الفنون القتالية
export const martialArts: Product[] = [
  { id: 501, name: "واقي رأس تايكوندو", price: 100, category: "الفنون القتالية", categorySlug: "martial-arts", image: "https://picsum.photos/300/300?random=501", description: "واقي رأس احترافي لرياضة التايكوندو" },
  { id: 502, name: "منصة الكرة السريعة للملاكمة", price: 350, category: "الفنون القتالية", categorySlug: "martial-arts", image: "https://picsum.photos/300/300?random=502", description: "منصة كرة سريعة لتدريبات الملاكمة وتحسين ردة الفعل" },
  { id: 503, name: "جهاز ملاكمة مع بلوتوث + قفازات", price: 170, originalPrice: 270, category: "الفنون القتالية", categorySlug: "martial-arts", image: "https://picsum.photos/300/300?random=503", description: "جهاز ملاكمة ذكي مع اتصال بلوتوث وقفازات" },
  { id: 504, name: "تارجيت تايكوندو مزدوج", price: 60, category: "الفنون القتالية", categorySlug: "martial-arts", image: "https://picsum.photos/300/300?random=504", description: "تارجيت مزدوج لتدريبات التايكوندو" },
  { id: 505, name: "تارجيت قدم تايكوندو", price: 60, category: "الفنون القتالية", categorySlug: "martial-arts", image: "https://picsum.photos/300/300?random=505", description: "تارجيت قدم لتدريبات الركل في التايكوندو" },
  { id: 506, name: "تارجيت يد تايكواندو", price: 50, category: "الفنون القتالية", categorySlug: "martial-arts", image: "https://picsum.photos/300/300?random=506", description: "تارجيت يد لتدريبات اللكمات في التايكوندو" },
];

// جميع المنتجات
export const allProducts: Product[] = [
  ...specialOffers,
  ...featuredProducts,
  ...sportsTools,
  ...sportsMachines,
  ...martialArts,
];

export const formatPrice = (price: number): string => {
  return `₪${price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
