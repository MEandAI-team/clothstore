import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ProductFilters from "@/components/ProductFilters";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SlidersHorizontal } from "lucide-react";
import greenTShirt from "@assets/generated_images/Green_t-shirt_product_2f0372fd.png";
import beigePants from "@assets/generated_images/Beige_pants_product_77fbd8c7.png";
import whiteHoodie from "@assets/generated_images/White_hoodie_product_d26a94da.png";
import creamJacket from "@assets/generated_images/Cream_jacket_product_92db4352.png";
import beigeJoggers from "@assets/generated_images/Beige_joggers_product_a1499885.png";
import denimShirt from "@assets/generated_images/Man_in_denim_shirt_1e5caa6c.png";
import leatherJacket from "@assets/generated_images/Man_in_leather_jacket_052ea4f4.png";
import formalWear from "@assets/generated_images/Man_in_formal_wear_70136f4f.png";
import kurta from "@assets/generated_images/Man_in_kurta_f683df41.png";
import blazer from "@assets/generated_images/Man_in_blazer_0f09faa5.png";
import athleisure from "@assets/generated_images/Man_in_athleisure_a9630d44.png";

export default function Shop() {
  const [filtersOpen, setFiltersOpen] = useState(false);

  // TODO: remove mock functionality
  const products = [
    { id: "1", name: "Cotton T-Shirt", price: 29.99, image: greenTShirt, category: "Tops", badge: "New" as const },
    { id: "2", name: "Casual Chinos", price: 59.99, image: beigePants, category: "Bottoms" },
    { id: "3", name: "Oversized Hoodie", price: 49.99, image: whiteHoodie, category: "Tops", badge: "Sale" as const },
    { id: "4", name: "Denim Jacket", price: 89.99, image: creamJacket, category: "Outerwear" },
    { id: "5", name: "Comfort Joggers", price: 44.99, image: beigeJoggers, category: "Bottoms" },
    { id: "6", name: "Casual Denim Shirt", price: 54.99, image: denimShirt, category: "Tops", badge: "New" as const },
    { id: "7", name: "Leather Jacket", price: 149.99, image: leatherJacket, category: "Outerwear" },
    { id: "8", name: "Formal Dress Shirt", price: 69.99, image: formalWear, category: "Formal Wear" },
    { id: "9", name: "Traditional Kurta", price: 79.99, image: kurta, category: "Ethnic Wear", badge: "New" as const },
    { id: "10", name: "Smart Casual Blazer", price: 119.99, image: blazer, category: "Formal Wear" },
    { id: "11", name: "Athletic Jogger Set", price: 89.99, image: athleisure, category: "Tops" },
    { id: "12", name: "Classic T-Shirt", price: 29.99, image: greenTShirt, category: "Tops" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold mb-2" data-testid="text-shop-title">All Products</h1>
              <p className="text-muted-foreground" data-testid="text-product-count">{products.length} products</p>
            </div>
            <div className="flex items-center gap-3">
              <Select defaultValue="featured">
                <SelectTrigger className="w-48" data-testid="select-sort">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                className="lg:hidden"
                onClick={() => setFiltersOpen(!filtersOpen)}
                data-testid="button-toggle-filters"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>

          <div className="flex gap-8">
            {/* Filters Sidebar - Desktop */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24">
                <ProductFilters />
              </div>
            </aside>

            {/* Mobile Filters */}
            {filtersOpen && (
              <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setFiltersOpen(false)}>
                <div className="absolute right-0 top-0 bottom-0 w-80 bg-background p-6 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                  <ProductFilters />
                </div>
              </div>
            )}

            {/* Product Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
                {products.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
