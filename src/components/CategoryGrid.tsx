import { Link } from "react-router-dom";
import catMachines from "@/assets/cat-machines.jpg";
import catTools from "@/assets/cat-tools.jpg";
import catWeights from "@/assets/cat-weights.jpg";
import catMartial from "@/assets/cat-martial.jpg";
import catAccessories from "@/assets/cat-accessories.jpg";
import catFeatured from "@/assets/cat-featured.jpg";

const cats = [
  { name: "أجهزة رياضية", count: 41, slug: "machines", image: catMachines },
  { name: "أدوات رياضية", count: 91, slug: "tools", image: catTools },
  { name: "الأوزان الرياضية", count: 28, slug: "weights", image: catWeights },
  { name: "الفنون القتالية", count: 20, slug: "martial-arts", image: catMartial },
  { name: "ملحقات رياضية", count: 89, slug: "accessories", image: catAccessories },
  { name: "منتجات مميزة", count: 6, slug: "featured", image: catFeatured },
];

const CategoryGrid = () => {
  return (
    <section className="container mx-auto py-8 px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cats.map((cat) => (
          <Link
            key={cat.slug}
            to={`/category/${cat.slug}`}
            className="relative group overflow-hidden rounded-lg aspect-[4/3]"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 right-0 left-0 p-4">
              <h3 className="text-white font-bold text-lg">{cat.name}</h3>
              <span className="text-white/80 text-sm">({cat.count} منتج)</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
