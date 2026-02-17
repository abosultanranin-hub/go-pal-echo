import { useCart } from "@/context/CartContext";
import { Product, formatPrice } from "@/data/products";
import { Link } from "react-router-dom";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const isOnSale = product.originalPrice && product.originalPrice > product.price;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="bg-card rounded-lg shadow-sm border border-border overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1 flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
        {isOnSale && (
          <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
            تخفيض!
          </span>
        )}
      </div>
      <div className="p-3 flex flex-col flex-1">
        <h3 className="font-bold text-foreground text-sm line-clamp-2 mb-2 min-h-[2.5rem]">{product.name}</h3>
        <div className="flex items-center gap-2 mb-3">
          {isOnSale && (
            <span className="text-muted-foreground line-through text-sm">{formatPrice(product.originalPrice!)}</span>
          )}
          <span className={`font-bold text-lg ${isOnSale ? "text-primary" : "text-foreground"}`}>
            {formatPrice(product.price)}
          </span>
        </div>
        <button
          onClick={handleAdd}
          className={`mt-auto w-full py-2.5 rounded-md font-bold text-sm transition-colors ${
            added
              ? "bg-green-600 text-white"
              : "bg-primary text-primary-foreground hover:bg-primary-hover"
          }`}
        >
          {added ? "✓ تمت الإضافة" : "إضافة إلى السلة"}
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
