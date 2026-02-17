import { useState, useMemo } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { allProducts, categories } from "@/data/products";

const StorePage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");

  const filtered = useMemo(() => {
    let products = selectedCategory === "all"
      ? allProducts
      : allProducts.filter((p) => p.categorySlug === selectedCategory);

    if (sortBy === "price-asc") products = [...products].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") products = [...products].sort((a, b) => b.price - a.price);
    return products;
  }, [selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <div className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-foreground mb-6">المتجر</h1>
        <div className="flex flex-col md:flex-row gap-6">
          {/* الشريط الجانبي */}
          <div className="w-full md:w-64 shrink-0">
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-bold text-foreground mb-3">الأقسام</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input
                    type="radio"
                    name="cat"
                    checked={selectedCategory === "all"}
                    onChange={() => setSelectedCategory("all")}
                    className="accent-primary"
                  />
                  الكل
                </label>
                {categories.map((cat) => (
                  <label key={cat.slug} className="flex items-center gap-2 cursor-pointer text-sm">
                    <input
                      type="radio"
                      name="cat"
                      checked={selectedCategory === cat.slug}
                      onChange={() => setSelectedCategory(cat.slug)}
                      className="accent-primary"
                    />
                    {cat.name} ({cat.count})
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* المنتجات */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">عرض {filtered.length} منتج</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-border rounded-md px-3 py-1.5 text-sm bg-background text-foreground"
              >
                <option value="newest">الأحدث</option>
                <option value="price-asc">السعر الأقل</option>
                <option value="price-desc">السعر الأعلى</option>
              </select>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default StorePage;
