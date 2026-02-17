import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import CategoryGrid from "@/components/CategoryGrid";
import ProductSection from "@/components/ProductSection";
import Footer from "@/components/Footer";
import {
  specialOffers,
  featuredProducts,
  sportsTools,
  sportsMachines,
  martialArts,
} from "@/data/products";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <HeroBanner />
      <CategoryGrid />
      <ProductSection title="عروض خاصة" products={specialOffers} viewAllLink="/store" />
      <div className="bg-secondary">
        <ProductSection title="منتجات مميزة" products={featuredProducts} viewAllLink="/store" />
      </div>
      <ProductSection title="أدوات رياضية" products={sportsTools} viewAllLink="/category/tools" />
      <div className="bg-secondary">
        <ProductSection title="أجهزة رياضية" products={sportsMachines} viewAllLink="/category/machines" />
      </div>
      <ProductSection title="الفنون القتالية" products={martialArts} viewAllLink="/category/martial-arts" />
      <div className="bg-secondary">
        <ProductSection title="أحدث المنتجات" products={sportsMachines} viewAllLink="/store" />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
