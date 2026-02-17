import { Product } from "@/data/products";
import ProductCard from "./ProductCard";
import SectionHeader from "./SectionHeader";

interface ProductSectionProps {
  title: string;
  products: Product[];
  viewAllLink?: string;
}

const ProductSection = ({ title, products, viewAllLink }: ProductSectionProps) => {
  return (
    <section className="container mx-auto py-8 px-4">
      <SectionHeader title={title} viewAllLink={viewAllLink} />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
