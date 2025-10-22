import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Hero_banner_lifestyle_shot_3efe2dcc.png";

export default function Hero() {
  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Sustainable fashion collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60" />
      </div>
      <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-4xl md:text-6xl font-semibold mb-4 tracking-tight" data-testid="text-hero-title">
            Sustainable Style for Everyone
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            Discover our eco-friendly collection of modern, minimalist clothing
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
    </section>
  );
}
