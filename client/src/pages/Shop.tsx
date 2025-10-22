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
import greenDress from "@assets/generated_images/Green_dress_product_ca84d257.png";
import creamJacket from "@assets/generated_images/Cream_jacket_product_92db4352.png";
import beigeJoggers from "@assets/generated_images/Beige_joggers_product_a1499885.png";
import greenSweater from "@assets/generated_images/Green_sweater_product_75315117.png";

export default function Shop() {
  const [filtersOpen, setFiltersOpen] = useState(false);

  // TODO: remove mock functionality
  const products = [
    { id: "1", name: "Organic Cotton T-Shirt", price: 29.99, image: greenTShirt, category: "Men's Tops", badge: "New" as const },
    { id: "2", name: "Linen Relaxed Pants", price: 59.99, image: beigePants, category: "Women's Bottoms" },
    { id: "3", name: "Oversized Hoodie", price: 49.99, image: whiteHoodie, category: "Unisex", badge: "Sale" as const },
    { id: "4", name: "Summer Midi Dress", price: 79.99, image: greenDress, category: "Women's Dresses", badge: "New" as const },
    { id: "5", name: "Sustainable Denim Jacket", price: 89.99, image: creamJacket, category: "Outerwear" },
    { id: "6", name: "Comfort Joggers", price: 44.99, image: beigeJoggers, category: "Men's Bottoms" },
    { id: "7", name: "Knit Sweater", price: 64.99, image: greenSweater, category: "Women's Tops" },
    { id: "8", name: "Organic Cotton T-Shirt", price: 29.99, image: greenTShirt, category: "Men's Tops" },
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
