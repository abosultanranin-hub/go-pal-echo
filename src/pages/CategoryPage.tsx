import { useParams } from "react-router-dom";
import { useMemo } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { allProducts, categories } from "@/data/products";

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();

  const category = categories.find((c) => c.slug === slug);
  const products = useMemo(
    () => (slug === "offers" ? allProducts.filter((p) => p.originalPrice) : allProducts.filter((p) => p.categorySlug === slug)),
    [slug]
  );

  const title = slug === "offers" ? "عروض مميزة" : category?.name || "المنتجات";

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <div className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-foreground mb-6">{title}</h1>
        <p className="text-muted-foreground mb-4">عرض {products.length} منتج</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CategoryPage;
