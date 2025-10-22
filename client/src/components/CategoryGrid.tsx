import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface Category {
  name: string;
  href: string;
  image: string;
  description: string;
}

export default function CategoryGrid() {
  const categories: Category[] = [
    {
      name: "Tops",
      href: "/shop?category=tops",
      image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600&h=800&fit=crop",
      description: "T-shirts, shirts, and more",
    },
    {
      name: "Bottoms",
      href: "/shop?category=bottoms",
      image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop",
      description: "Jeans, chinos, and trousers",
    },
    {
      name: "Outerwear",
      href: "/shop?category=outerwear",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop",
      description: "Jackets, coats, and blazers",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12" data-testid="text-categories-title">
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.name} href={category.href}>
              <div className="group cursor-pointer h-[400px] relative overflow-hidden rounded-md" data-testid={`card-category-${category.name.toLowerCase()}`}>
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-semibold mb-2" data-testid={`text-category-name-${category.name.toLowerCase()}`}>
                    {category.name}
                  </h3>
                  <p className="text-white/90 mb-4" data-testid={`text-category-desc-${category.name.toLowerCase()}`}>
                    {category.description}
                  </p>
                  <Button variant="outline" size="sm" className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20" data-testid={`button-shop-${category.name.toLowerCase()}`}>
                    Shop {category.name}
                  </Button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
