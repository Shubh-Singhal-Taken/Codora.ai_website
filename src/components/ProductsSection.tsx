import { Button } from "@/components/ui/button";
import { ArrowRight, Rocket } from "lucide-react";

const ProductsSection = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-background via-muted/30 to-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-3 h-3 bg-primary/20 rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-2 h-2 bg-secondary/20 rounded-full animate-pulse delay-1000" />
        <div className="absolute bottom-32 left-1/4 w-2.5 h-2.5 bg-accent/20 rounded-full animate-pulse delay-500" />
        <div className="absolute bottom-20 right-1/3 w-3 h-3 bg-primary/20 rounded-full animate-pulse delay-1500" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full text-sm font-medium border border-primary/20 mb-6">
            <Rocket className="w-4 h-4 text-secondary" />
            <span className="text-primary">Our Products</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Powerful AI Solutions
            </span>
            <br />
            <span className="text-foreground">for Every Need</span>
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            Discover our comprehensive suite of AI-powered products designed to transform 
            your business operations and accelerate your digital transformation journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        </div>

        <div className="text-center mt-16">
          <div className="glass p-8 rounded-2xl border border-primary/20 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Join thousands of companies already using Codora AI to automate workflows, 
              enhance productivity, and drive innovation. Start your journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="glow" size="lg" className="group">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
