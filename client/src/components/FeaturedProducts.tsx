import ProductCard from "./ProductCard";
import greenTShirt from "@assets/generated_images/Green_t-shirt_product_2f0372fd.png";
import beigePants from "@assets/generated_images/Beige_pants_product_77fbd8c7.png";
import whiteHoodie from "@assets/generated_images/White_hoodie_product_d26a94da.png";
import greenDress from "@assets/generated_images/Green_dress_product_ca84d257.png";

export default function FeaturedProducts() {
  // TODO: remove mock functionality
  const products = [
    {
      id: "1",
      name: "Organic Cotton T-Shirt",
      price: 29.99,
      image: greenTShirt,
      category: "Men's Tops",
      badge: "New" as const,
    },
    {
      id: "2",
      name: "Linen Relaxed Pants",
      price: 59.99,
      image: beigePants,
      category: "Women's Bottoms",
    },
    {
      id: "3",
      name: "Oversized Hoodie",
      price: 49.99,
      image: whiteHoodie,
      category: "Unisex",
      badge: "Sale" as const,
    },
    {
      id: "4",
      name: "Summer Midi Dress",
      price: 79.99,
      image: greenDress,
      category: "Women's Dresses",
      badge: "New" as const,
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
