import { useState } from "react";
import { useRoute } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductCard from "@/components/ProductCard";
import greenTShirt from "@assets/generated_images/Green_t-shirt_product_2f0372fd.png";
import beigePants from "@assets/generated_images/Beige_pants_product_77fbd8c7.png";
import whiteHoodie from "@assets/generated_images/White_hoodie_product_d26a94da.png";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  // TODO: remove mock functionality
  const product = {
    id: params?.id || "1",
    name: "Organic Cotton T-Shirt",
    price: 29.99,
    image: greenTShirt,
    category: "Men's Tops",
    badge: "New" as const,
    description: "Made from 100% organic cotton, this t-shirt offers supreme comfort and breathability. Perfect for everyday wear, it features a classic fit and eco-friendly production.",
    fabric: "100% Organic Cotton, GOTS certified, Pre-shrunk, Soft hand feel",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    inStock: true,
  };

  const relatedProducts = [
    { id: "2", name: "Linen Relaxed Pants", price: 59.99, image: beigePants, category: "Women's Bottoms" },
    { id: "3", name: "Oversized Hoodie", price: 49.99, image: whiteHoodie, category: "Unisex", badge: "Sale" as const },
  ];

  const handleAddToCart = () => {
    console.log("Add to cart:", { productId: product.id, size: selectedSize, quantity });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
            {/* Image */}
            <div className="aspect-[3/4] bg-accent rounded-md overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>

            {/* Details */}
            <div>
              {product.badge && (
                <Badge className="mb-3" data-testid="badge-product">
                  {product.badge}
                </Badge>
              )}
              <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wide" data-testid="text-category">
                {product.category}
              </p>
              <h1 className="text-3xl md:text-4xl font-semibold mb-4" data-testid="text-product-name">
                {product.name}
              </h1>
              <p className="text-2xl font-semibold mb-6" data-testid="text-product-price">
                ${product.price.toFixed(2)}
              </p>

              <p className="text-muted-foreground mb-6" data-testid="text-description">
                {product.description}
              </p>

              {/* Size Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">Select Size</label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <Button
                      key={size}
                      variant={selectedSize === size ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedSize(size)}
                      data-testid={`button-size-${size.toLowerCase()}`}
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">Quantity</label>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    data-testid="button-decrease-quantity"
                  >
                    -
                  </Button>
                  <span className="w-12 text-center" data-testid="text-quantity">{quantity}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    data-testid="button-increase-quantity"
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mb-8 flex-wrap">
                <Button
                  size="lg"
                  className="flex-1 min-w-[200px]"
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                  data-testid="button-add-to-cart"
                >
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  className="flex-1 min-w-[200px]"
                  disabled={!selectedSize}
                  data-testid="button-buy-now"
                >
                  Buy Now
                </Button>
              </div>

              {/* Additional Info */}
              <Tabs defaultValue="description">
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="description" data-testid="tab-description">Description</TabsTrigger>
                  <TabsTrigger value="fabric" data-testid="tab-fabric">Fabric Details</TabsTrigger>
                  <TabsTrigger value="size" data-testid="tab-size">Size Guide</TabsTrigger>
                </TabsList>
                <TabsContent value="description" className="mt-4">
                  <p className="text-sm text-muted-foreground">{product.description}</p>
                </TabsContent>
                <TabsContent value="fabric" className="mt-4">
                  <p className="text-sm text-muted-foreground">{product.fabric}</p>
                </TabsContent>
                <TabsContent value="size" className="mt-4">
                  <p className="text-sm text-muted-foreground">Standard fit. Runs true to size. Check our size chart for detailed measurements.</p>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Related Products */}
          <div>
            <h2 className="text-2xl font-semibold mb-6" data-testid="text-related-title">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} {...p} />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
