import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiInstagram, SiFacebook } from "react-icons/si";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter signup:", email);
    setEmail("");
  };

  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-semibold text-primary mb-4">Emerald Wear</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Sustainable fashion for a better tomorrow. Quality clothing that cares for the planet.
            </p>
            <div className="flex gap-3">
              <Button size="icon" variant="ghost" data-testid="button-instagram">
                <SiInstagram className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-facebook">
                <SiFacebook className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-medium mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/men"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-men">Men</a></Link></li>
              <li><Link href="/women"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-women">Women</a></Link></li>
              <li><Link href="/kids"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-kids">Kids</a></Link></li>
              <li><Link href="/shop"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-all">All Products</a></Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-medium mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-about">About Us</a></Link></li>
              <li><Link href="/contact"><a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-contact">Contact</a></Link></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-shipping">Shipping</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-returns">Returns</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-medium mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe for exclusive offers and updates
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-newsletter"
              />
              <Button type="submit" data-testid="button-subscribe">
                Join
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p data-testid="text-copyright">© 2025 Emerald Wear. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
