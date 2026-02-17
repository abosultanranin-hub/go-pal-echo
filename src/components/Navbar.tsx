import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Search, Menu, X, ChevronDown } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";

const navLinks = [
  { label: "الرئيسية", path: "/" },
  { label: "المتجر", path: "/store" },
  {
    label: "أدوات رياضية",
    path: "/category/tools",
    dropdown: [
      { label: "أدوات رياضية", path: "/category/tools" },
      { label: "المقاومات الباندز", path: "/category/tools" },
      { label: "عقل التمارين", path: "/category/tools" },
      { label: "الترامبولين", path: "/category/tools" },
    ],
  },
  { label: "أجهزة رياضية", path: "/category/machines" },
  { label: "الأوزان الرياضية", path: "/category/weights" },
  {
    label: "ملحقات رياضية",
    path: "/category/accessories",
    dropdown: [
      { label: "مستلزمات رياضية", path: "/category/accessories" },
      { label: "المشدات الطبية", path: "/category/accessories" },
      { label: "مطرات رياضية", path: "/category/accessories" },
    ],
  },
  { label: "الفنون القتالية", path: "/category/martial-arts" },
  { label: "عروض مميزة", path: "/category/offers", special: true },
  { label: "حسابي", path: "/store" },
];

const Navbar = () => {
  const { cartTotal, cartCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        {/* الشعار */}
        <Link to="/" className="flex flex-col items-start">
          <span className="text-xl font-extrabold text-primary leading-tight">Go Pal Store</span>
          <span className="text-xs text-muted-foreground">المتجر الفلسطيني</span>
        </Link>

        {/* روابط التنقل - سطح المكتب */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative group"
              onMouseEnter={() => link.dropdown && setOpenDropdown(link.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                to={link.path}
                className={`px-3 py-2 text-sm font-semibold transition-colors hover:text-primary ${
                  link.special ? "text-primary" : "text-foreground"
                } flex items-center gap-1`}
              >
                {link.label}
                {link.dropdown && <ChevronDown className="w-3 h-3" />}
              </Link>
              {link.dropdown && openDropdown === link.label && (
                <div className="absolute top-full right-0 bg-background border border-border rounded-md shadow-lg min-w-[180px] py-1 z-50">
                  {link.dropdown.map((sub) => (
                    <Link
                      key={sub.label}
                      to={sub.path}
                      className="block px-4 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* أيقونات البحث والسلة */}
        <div className="flex items-center gap-4">
          <button className="text-foreground hover:text-primary transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <Link to="/cart" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
            <div className="relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-sm font-semibold hidden sm:inline">{formatPrice(cartTotal)}</span>
          </Link>
          <button className="lg:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          {navLinks.map((link) => (
            <div key={link.label}>
              <Link
                to={link.path}
                className={`block px-4 py-3 text-sm font-semibold border-b border-border transition-colors hover:bg-secondary ${
                  link.special ? "text-primary" : "text-foreground"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
              {link.dropdown?.map((sub) => (
                <Link
                  key={sub.label}
                  to={sub.path}
                  className="block px-8 py-2 text-sm text-muted-foreground border-b border-border hover:bg-secondary"
                  onClick={() => setMobileOpen(false)}
                >
                  {sub.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
