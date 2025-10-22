import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  badge?: "New" | "Sale";
}

export default function ProductCard({ id, name, price, image, category, badge }: ProductCardProps) {
  return (
    <Link href={`/product/${id}`}>
      <div className="group cursor-pointer" data-testid={`card-product-${id}`}>
        <div className="relative aspect-[3/4] bg-accent rounded-md overflow-hidden mb-3">
          {badge && (
            <Badge className="absolute top-2 left-2 z-10" data-testid={`badge-${badge.toLowerCase()}`}>
              {badge}
            </Badge>
          )}
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide" data-testid={`text-category-${id}`}>
            {category}
          </p>
          <h3 className="text-base font-medium mb-2 text-foreground" data-testid={`text-name-${id}`}>
            {name}
          </h3>
          <p className="text-lg font-semibold text-foreground" data-testid={`text-price-${id}`}>
            ${price.toFixed(2)}
          </p>
        </div>
      </div>
    </Link>
  );
}
