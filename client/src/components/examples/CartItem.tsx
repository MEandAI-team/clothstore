import CartItem from '../CartItem';
import productImage from '@assets/generated_images/Green_t-shirt_product_2f0372fd.png';

export default function CartItemExample() {
  return (
    <div className="w-full max-w-md p-4 bg-card rounded-md">
      <CartItem
        id="1"
        name="Organic Cotton T-Shirt"
        price={29.99}
        image={productImage}
        size="M"
        color="Emerald Green"
        quantity={2}
        onUpdateQuantity={(id, qty) => console.log('Update quantity:', id, qty)}
        onRemove={(id) => console.log('Remove item:', id)}
      />
    </div>
  );
}
