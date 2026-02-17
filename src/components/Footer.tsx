import { Link } from "react-router-dom";
import { Facebook, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="container mx-auto py-10 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* روابط سريعة */}
          <div>
            <h4 className="font-bold text-white text-lg mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              {["الرئيسية", "سياستنا", "حسابي", "سلة التسوق", "إتصل بنا"].map((l) => (
                <li key={l}>
                  <Link to="/" className="hover:text-white transition-colors">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* الأقسام */}
          <div>
            <h4 className="font-bold text-white text-lg mb-4">الأقسام</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "أدوات رياضية", slug: "tools" },
                { label: "أجهزة رياضية", slug: "machines" },
                { label: "الأوزان الرياضية", slug: "weights" },
                { label: "ملحقات رياضية", slug: "accessories" },
                { label: "عروض مميزة", slug: "offers" },
              ].map((c) => (
                <li key={c.slug}>
                  <Link to={`/category/${c.slug}`} className="hover:text-white transition-colors">{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* معلومات المتجر */}
          <div>
            <h4 className="font-bold text-white text-lg mb-2">المتجر الفلسطيني للتسوق الالكتروني</h4>
            <p className="text-sm mb-4">أفضل المنتجات الرياضية بأسعار تنافسية مع توصيل لجميع المناطق</p>
            <div className="flex gap-3">
              <a href="#" className="text-footer-foreground hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-footer-foreground hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 text-center py-4 text-sm">
        © 2024 Go Pal Store - جميع الحقوق محفوظة
      </div>
    </footer>
  );
};

export default Footer;
