import ProductCard from "./ProductCard";
import greenTShirt from "@assets/generated_images/Green_t-shirt_product_2f0372fd.png";
import beigePants from "@assets/generated_images/Beige_pants_product_77fbd8c7.png";
import whiteHoodie from "@assets/generated_images/White_hoodie_product_d26a94da.png";
import creamJacket from "@assets/generated_images/Cream_jacket_product_92db4352.png";
import denimShirt from "@assets/generated_images/Man_in_denim_shirt_1e5caa6c.png";
import leatherJacket from "@assets/generated_images/Man_in_leather_jacket_052ea4f4.png";
import kurta from "@assets/generated_images/Man_in_kurta_f683df41.png";
import blazer from "@assets/generated_images/Man_in_blazer_0f09faa5.png";

export default function FeaturedProducts() {
  // TODO: remove mock functionality
  const products = [
    {
      id: "1",
      name: "Cotton T-Shirt",
      price: 29.99,
      image: greenTShirt,
      category: "Tops",
      badge: "New" as const,
    },
    {
      id: "2",
      name: "Casual Chinos",
      price: 59.99,
      image: beigePants,
      category: "Bottoms",
    },
    {
      id: "3",
      name: "Oversized Hoodie",
      price: 49.99,
      image: whiteHoodie,
      category: "Tops",
      badge: "Sale" as const,
    },
    {
      id: "4",
      name: "Denim Jacket",
      price: 89.99,
      image: creamJacket,
      category: "Outerwear",
    },
    {
      id: "5",
      name: "Casual Denim Shirt",
      price: 44.99,
      image: denimShirt,
      category: "Tops",
      badge: "New" as const,
    },
    {
      id: "6",
      name: "Leather Jacket",
      price: 149.99,
      image: leatherJacket,
      category: "Outerwear",
    },
    {
      id: "7",
      name: "Traditional Kurta",
      price: 69.99,
      image: kurta,
      category: "Ethnic Wear",
    },
    {
      id: "8",
      name: "Smart Casual Blazer",
      price: 119.99,
      image: blazer,
      category: "Formal Wear",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-accent">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12" data-testid="text-featured-title">
          New Arrivals
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
