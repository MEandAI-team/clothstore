import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import denimShirt from "@assets/generated_images/Man_in_denim_shirt_1e5caa6c.png";
import leatherJacket from "@assets/generated_images/Man_in_leather_jacket_052ea4f4.png";
import formalWear from "@assets/generated_images/Man_in_formal_wear_70136f4f.png";
import kurta from "@assets/generated_images/Man_in_kurta_f683df41.png";
import blazer from "@assets/generated_images/Man_in_blazer_0f09faa5.png";
import athleisure from "@assets/generated_images/Man_in_athleisure_a9630d44.png";

export default function Hero() {
  const images = [denimShirt, leatherJacket, formalWear, kurta, blazer, athleisure];

  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      {/* Spinning Image Carousel */}
      <div className="absolute inset-0">
        <div className="relative w-full h-full overflow-hidden">
          {/* First set of images */}
          <div className="absolute inset-0 flex animate-scroll">
            {images.map((img, index) => (
              <div key={`img-1-${index}`} className="flex-shrink-0 w-1/3 md:w-1/4 h-full">
                <img
                  src={img}
                  alt={`Fashion ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          {/* Duplicate set for seamless loop */}
          <div className="absolute inset-0 flex animate-scroll-duplicate">
            {images.map((img, index) => (
              <div key={`img-2-${index}`} className="flex-shrink-0 w-1/3 md:w-1/4 h-full">
                <img
                  src={img}
                  alt={`Fashion ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black/70" />
      </div>

      {/* Hero Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center justify-center z-10">
        <div className="text-center text-white">
          <h1 className="text-4xl md:text-6xl font-semibold mb-4 tracking-tight" data-testid="text-hero-title">
            Modern Style for the Modern Man
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            Discover our collection of quality, contemporary clothing
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/shop">
              <Button variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20" data-testid="button-shop-now">
                Shop Now
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg" className="bg-transparent backdrop-blur-sm border-white/30 text-white hover:bg-white/10" data-testid="button-learn-more">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }

        .animate-scroll-duplicate {
          animation: scroll 30s linear infinite;
          animation-delay: -15s;
        }
      `}</style>
    </section>
  );
}
