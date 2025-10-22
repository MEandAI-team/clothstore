import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartItem from "@/components/CartItem";
import OrderSummary from "@/components/OrderSummary";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import greenTShirt from "@assets/generated_images/Green_t-shirt_product_2f0372fd.png";
import beigePants from "@assets/generated_images/Beige_pants_product_77fbd8c7.png";
import whiteHoodie from "@assets/generated_images/White_hoodie_product_d26a94da.png";

export default function Cart() {
  // TODO: remove mock functionality
  const [cartItems, setCartItems] = useState([
    { id: "1", name: "Organic Cotton T-Shirt", price: 29.99, image: greenTShirt, size: "M", color: "Emerald Green", quantity: 2 },
    { id: "2", name: "Linen Relaxed Pants", price: 59.99, image: beigePants, size: "L", color: "Beige", quantity: 1 },
    { id: "3", name: "Oversized Hoodie", price: 49.99, image: whiteHoodie, size: "XL", color: "White", quantity: 1 },
  ]);

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const handleRemove = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <h1 className="text-3xl font-semibold mb-8" data-testid="text-cart-title">Shopping Cart</h1>

          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-6" data-testid="text-empty-cart">Your cart is empty</p>
              <Link href="/shop">
                <Button data-testid="button-continue-shopping">Continue Shopping</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="bg-card border border-card-border rounded-md p-6">
                  {cartItems.map((item) => (
                    <CartItem
                      key={item.id}
                      {...item}
                      onUpdateQuantity={handleUpdateQuantity}
                      onRemove={handleRemove}
                    />
                  ))}
                </div>
                <Link href="/shop">
                  <Button variant="ghost" className="mt-4" data-testid="button-continue">
                    ← Continue Shopping
                  </Button>
                </Link>
              </div>

              {/* Order Summary */}
              <div>
                <div className="sticky top-24">
                  <OrderSummary
                    subtotal={subtotal}
                    shipping={shipping}
                    tax={tax}
                    onCheckout={() => console.log('Proceed to checkout')}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
