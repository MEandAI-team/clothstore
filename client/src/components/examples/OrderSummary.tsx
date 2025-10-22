import OrderSummary from '../OrderSummary';

export default function OrderSummaryExample() {
  return (
    <div className="w-full max-w-sm">
      <OrderSummary
        subtotal={89.97}
        shipping={0}
        tax={7.20}
        onCheckout={() => console.log('Checkout clicked')}
      />
    </div>
  );
}
