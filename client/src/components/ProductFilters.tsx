import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { X } from "lucide-react";

export default function ProductFilters() {
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);

  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const colors = ["Black", "White", "Gray", "Beige", "Green", "Blue", "Navy", "Brown"];
  const categories = [
    { label: "All", value: "all" },
    { label: "👕 Tops", value: "tops", subcategories: ["T-Shirts", "Polo Shirts", "Shirts", "Henley Shirts", "Tank Tops", "Sweatshirts", "Hoodies", "Sweaters"] },
    { label: "👖 Bottoms", value: "bottoms", subcategories: ["Jeans", "Chinos", "Trousers", "Joggers", "Sweatpants", "Shorts", "Track Pants"] },
    { label: "🧥 Outerwear", value: "outerwear", subcategories: ["Denim Jackets", "Leather Jackets", "Bomber Jackets", "Parkas", "Windcheaters", "Trench Coats", "Overcoats"] },
    { label: "🧣 Ethnic Wear", value: "ethnic", subcategories: ["Kurta", "Sherwani", "Nehru Jacket", "Dhoti", "Pathani Suit", "Indo-Western Sets"] },
    { label: "👔 Formal Wear", value: "formal", subcategories: ["Dress Shirts", "Dress Pants", "Blazers", "Waistcoats", "Suits", "Ties"] },
  ];

  const handleSizeToggle = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const handleColorToggle = (color: string) => {
    setSelectedColors(prev =>
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const clearFilters = () => {
    setPriceRange([0, 200]);
    setSelectedSizes([]);
    setSelectedColors([]);
  };

  return (
    <div className="space-y-6" data-testid="filters-container">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">Filters</h3>
        <Button variant="ghost" size="sm" onClick={clearFilters} data-testid="button-clear-filters">
          <X className="h-4 w-4 mr-1" />
          Clear
        </Button>
      </div>

      {/* Category */}
      <div>
        <h4 className="font-medium mb-3">Category</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.value}>
              <div className="flex items-center gap-2">
                <Checkbox id={`category-${category.value}`} data-testid={`checkbox-category-${category.value}`} />
                <Label htmlFor={`category-${category.value}`} className="text-sm cursor-pointer">
                  {category.label}
                </Label>
              </div>
              {category.subcategories && (
                <div className="ml-6 mt-1 space-y-1">
                  {category.subcategories.map((sub) => (
                    <div key={sub} className="flex items-center gap-2">
                      <Checkbox id={`sub-${sub}`} data-testid={`checkbox-${sub.toLowerCase().replace(/\s+/g, '-')}`} className="h-3 w-3" />
                      <Label htmlFor={`sub-${sub}`} className="text-xs cursor-pointer text-muted-foreground">
                        {sub}
                      </Label>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <h4 className="font-medium mb-3">Size</h4>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <Button
              key={size}
              size="sm"
              variant={selectedSizes.includes(size) ? "default" : "outline"}
              onClick={() => handleSizeToggle(size)}
              data-testid={`button-size-${size.toLowerCase()}`}
            >
              {size}
            </Button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <h4 className="font-medium mb-3">Color</h4>
        <div className="space-y-2">
          {colors.map((color) => (
            <div key={color} className="flex items-center gap-2">
              <Checkbox
                id={`color-${color}`}
                checked={selectedColors.includes(color)}
                onCheckedChange={() => handleColorToggle(color)}
                data-testid={`checkbox-color-${color.toLowerCase()}`}
              />
              <Label htmlFor={`color-${color}`} className="text-sm cursor-pointer">
                {color}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-medium mb-3">Price Range</h4>
        <div className="px-2">
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            max={200}
            step={10}
            className="mb-4"
            data-testid="slider-price"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span data-testid="text-price-min">${priceRange[0]}</span>
            <span data-testid="text-price-max">${priceRange[1]}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
