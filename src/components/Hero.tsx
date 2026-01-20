import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

export default function Hero() {
  return (
    <section className="relative overflow-hidden gradient-hero border-b">
      <div className="container py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Buy Easy
              <span className="gradient-primary bg-clip-text text-transparent block">
                Tech & Lifestyle
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-md">
              Shop the latest in technology and premium accessories. Quality products, 
              fast shipping, and exceptional customer service.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gap-2 shadow-elegant">
                Shop Now
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline">
                View Collection
              </Button>
            </div>
            
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-primary">10k+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Products</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">4.8</div>
                <div className="text-sm text-muted-foreground">Rating</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 gradient-primary blur-3xl opacity-20 rounded-full"></div>
            <img
              src={heroBanner}
              alt="Premium products"
              className="relative rounded-2xl shadow-elegant w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
