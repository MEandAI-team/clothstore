import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Leaf, Users, Heart } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Quality",
      description: "Premium materials and craftsmanship in every garment",
    },
    {
      icon: Users,
      title: "Style",
      description: "Contemporary designs for the modern lifestyle",
    },
    {
      icon: Leaf,
      title: "Comfort",
      description: "Fashion that feels as good as it looks",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-semibold mb-6" data-testid="text-about-title">
              About Ravals
            </h1>
            <p className="text-lg text-muted-foreground" data-testid="text-about-intro">
              We believe in creating quality, modern fashion that elevates your style. 
              Every piece we create is thoughtfully designed for the contemporary man.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {values.map((value, index) => (
              <Card key={index} className="p-8 text-center" data-testid={`card-value-${index}`}>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3" data-testid={`text-value-title-${index}`}>
                  {value.title}
                </h3>
                <p className="text-muted-foreground" data-testid={`text-value-desc-${index}`}>
                  {value.description}
                </p>
              </Card>
            ))}
          </div>

          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-semibold mb-6" data-testid="text-story-title">Our Story</h2>
            <div className="space-y-4 text-muted-foreground">
              <p data-testid="text-story-p1">
                Founded in 2020, Ravals started with a simple mission: to provide quality, modern fashion 
                for the contemporary man. We've grown from a small team of passionate designers to a 
                brand that's redefining men's fashion.
              </p>
              <p data-testid="text-story-p2">
                Every garment we create is designed with attention to detail, combining style with comfort. 
                From casual wear to formal attire, ethnic wear to modern streetwear, we offer a complete 
                wardrobe solution for today's discerning gentleman.
              </p>
              <p data-testid="text-story-p3">
                Join us in experiencing fashion that's crafted for your lifestyle.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
