import ProductCard from '../ProductCard';
import productImage from '@assets/generated_images/Green_t-shirt_product_2f0372fd.png';

export default function ProductCardExample() {
  return (
    <div className="w-64">
      <ProductCard
        id="1"
        name="Organic Cotton T-Shirt"
        price={29.99}
        image={productImage}
        category="Men's Tops"
        badge="New"
      />
    </div>
  );
}
