import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { allProducts, formatPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Minus, Plus } from "lucide-react";

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const product = allProducts.find((p) => p.id === Number(id));
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <AnnouncementBar />
        <Navbar />
        <div className="container mx-auto py-20 text-center">
          <h1 className="text-2xl font-bold">المنتج غير موجود</h1>
          <Link to="/store" className="text-primary mt-4 inline-block">العودة للمتجر</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const isOnSale = product.originalPrice && product.originalPrice > product.price;

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({ id: product.id, name: product.name, price: product.price, image: product.image });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <div className="container mx-auto py-8 px-4">
        <div className="text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-primary">الرئيسية</Link>
          {" / "}
          <Link to={`/category/${product.categorySlug}`} className="hover:text-primary">{product.category}</Link>
          {" / "}
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aspect-square rounded-lg overflow-hidden border border-border">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>

          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{product.name}</h1>

            <div className="flex items-center gap-3 mb-4">
              {isOnSale && (
                <>
                  <span className="text-muted-foreground line-through text-lg">{formatPrice(product.originalPrice!)}</span>
                  <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">تخفيض!</span>
                </>
              )}
              <span className="text-primary text-3xl font-bold">{formatPrice(product.price)}</span>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-4 mb-6">
              <span className="font-semibold text-foreground">الكمية:</span>
              <div className="flex items-center border border-border rounded-md">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 hover:bg-secondary transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 py-2 font-bold border-x border-border min-w-[3rem] text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 hover:bg-secondary transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              onClick={handleAdd}
              className={`w-full py-3 rounded-md font-bold text-lg transition-colors ${
                added ? "bg-green-600 text-white" : "bg-primary text-primary-foreground hover:bg-primary-hover"
              }`}
            >
              {added ? "✓ تمت الإضافة إلى السلة" : "إضافة إلى السلة"}
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductPage;
