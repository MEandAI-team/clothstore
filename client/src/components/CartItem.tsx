import { Button } from "@/components/ui/button";
import { Minus, Plus, X } from "lucide-react";

export interface CartItemProps {
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export default function CartItem({
  id,
  name,
  price,
  image,
  size,
  color,
  quantity,
  onUpdateQuantity,
  onRemove,
}: CartItemProps) {
  return (
    <div className="flex gap-4 py-4 border-b border-border" data-testid={`cart-item-${id}`}>
      <div className="w-24 h-24 flex-shrink-0 bg-accent rounded-md overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-medium text-sm" data-testid={`text-item-name-${id}`}>{name}</h3>
          <Button
            size="icon"
            variant="ghost"
            className="h-6 w-6 flex-shrink-0"
            onClick={() => onRemove(id)}
            data-testid={`button-remove-${id}`}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mb-2" data-testid={`text-details-${id}`}>
          {color} / Size {size}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="outline"
              className="h-7 w-7"
              onClick={() => onUpdateQuantity(id, Math.max(1, quantity - 1))}
              data-testid={`button-decrease-${id}`}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="text-sm font-medium w-8 text-center" data-testid={`text-quantity-${id}`}>
              {quantity}
            </span>
            <Button
              size="icon"
              variant="outline"
              className="h-7 w-7"
              onClick={() => onUpdateQuantity(id, quantity + 1)}
              data-testid={`button-increase-${id}`}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          <p className="font-semibold text-sm" data-testid={`text-price-${id}`}>
            ${(price * quantity).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
