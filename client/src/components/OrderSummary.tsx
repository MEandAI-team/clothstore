import { Button } from "@/components/ui/button";

export interface OrderSummaryProps {
  subtotal: number;
  shipping: number;
  tax: number;
  onCheckout?: () => void;
}

export default function OrderSummary({ subtotal, shipping, tax, onCheckout }: OrderSummaryProps) {
  const total = subtotal + shipping + tax;

  return (
    <div className="bg-card border border-card-border rounded-md p-6 space-y-4" data-testid="order-summary">
      <h2 className="text-lg font-semibold">Order Summary</h2>
      
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span data-testid="text-subtotal">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Shipping</span>
          <span data-testid="text-shipping">
            {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Tax</span>
          <span data-testid="text-tax">${tax.toFixed(2)}</span>
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <div className="flex justify-between items-center mb-4">
          <span className="font-semibold">Total</span>
          <span className="text-xl font-semibold" data-testid="text-total">${total.toFixed(2)}</span>
        </div>
        <Button className="w-full" size="lg" onClick={onCheckout} data-testid="button-checkout">
          Proceed to Checkout
        </Button>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        Free shipping on orders over $50
      </p>
    </div>
  );
}
