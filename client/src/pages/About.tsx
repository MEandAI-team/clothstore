import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Leaf, Users, Heart } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Leaf,
      title: "Sustainable",
      description: "We use only organic, eco-friendly materials sourced responsibly",
    },
    {
      icon: Users,
      title: "Ethical",
      description: "Fair trade practices and ethical manufacturing for all our products",
    },
    {
      icon: Heart,
      title: "Quality",
      description: "Timeless designs crafted with care to last for years",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-semibold mb-6" data-testid="text-about-title">
              About Emerald Wear
            </h1>
            <p className="text-lg text-muted-foreground" data-testid="text-about-intro">
              We believe in creating beautiful, sustainable fashion that doesn't compromise on style or ethics. 
              Every piece we create is thoughtfully designed with both people and planet in mind.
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
                Founded in 2020, Emerald Wear started with a simple mission: to prove that fashion can be 
                both beautiful and sustainable. We've grown from a small team of passionate designers to a 
                global brand that's changing the way people think about their wardrobe.
              </p>
              <p data-testid="text-story-p2">
                Every garment we create is made from organic, sustainable materials and produced in facilities 
                that treat workers fairly and minimize environmental impact. We believe in transparency, which 
                is why we're proud to share our entire supply chain with our customers.
              </p>
              <p data-testid="text-story-p3">
                Join us in creating a more sustainable future, one outfit at a time.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
