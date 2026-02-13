import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";
import { AgentsGraph, UptimeGraph, SupportGraph } from "./StatsGraphs";

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sandeep",
      role: "Oracle HCM Engineer",
      company: "TechFlow Innovations",
      industry: "Software Development",
      avatar: "SC",
      rating: 5,
      content: "Codora AI has revolutionized our development workflow. We've reduced our project delivery time by 40% and our team's productivity has skyrocketed. The AI agents handle repetitive tasks seamlessly, allowing our developers to focus on creative problem-solving.",
      highlight: "40% faster delivery",
    },
    {
      id: 2,
      name: "Knee Lathur",
      role: "VP of Operations",
      company: "Pacific Corporate Ltd.",
      industry: "Logistics & Supply Chain",
      avatar: "MR",
      rating: 5,
      content: "The automation capabilities are incredible. Our customer service response time improved by 60%, and we've eliminated manual data entry errors completely. Codora's AI agents work 24/7, providing consistent service quality.",
      highlight: "60% faster response time",
    },
    {
      id: 3,
      name: "Dr. Emily Watson",
      role: "Research Director",
      company: "BioTech Innovations",
      industry: "Healthcare & Research",
      avatar: "EW",
      rating: 5,
      content: "Codora AI has transformed our research processes. The intelligent data analysis and pattern recognition capabilities have accelerated our research timeline by months. It's like having a brilliant AI research assistant working around the clock.",
      highlight: "Months of research saved",
    },
  ];

  const getIndustryColor = (industry: string) => {
    const colors = {
      "Software Development": "bg-blue-100 text-blue-800 border-blue-200",
      "Logistics & Supply Chain": "bg-green-100 text-green-800 border-green-200",
      "Healthcare & Research": "bg-purple-100 text-purple-800 border-purple-200",
      "Marketing & Advertising": "bg-pink-100 text-pink-800 border-pink-200",
      "Financial Services": "bg-yellow-100 text-yellow-800 border-yellow-200",
      "E-commerce & Retail": "bg-orange-100 text-orange-800 border-orange-200",
    };
    return colors[industry as keyof typeof colors] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  return (
    <section className="py-24 bg-gradient-to-br from-muted/30 via-background to-muted/20 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-3 h-3 bg-primary/10 rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-2 h-2 bg-secondary/10 rounded-full animate-pulse delay-1000" />
        <div className="absolute bottom-32 left-1/4 w-2.5 h-2.5 bg-accent/10 rounded-full animate-pulse delay-500" />
        <div className="absolute bottom-20 right-1/3 w-3 h-3 bg-primary/10 rounded-full animate-pulse delay-1500" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full text-sm font-medium border border-primary/20 mb-6">
            <Quote className="w-4 h-4 text-secondary" />
            <span className="text-primary">Customer Stories</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Trusted by</span>
            <br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Industry Leaders
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            Discover how businesses across industries are transforming their operations 
            and achieving remarkable results with Codora AI's intelligent automation solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="glass p-6 rounded-2xl border border-primary/10 hover:border-primary/20 transition-all duration-300 bg-card/30 backdrop-blur-md h-64 flex flex-col items-center justify-center">
            <AgentsGraph />
          </div>
          <div className="glass p-6 rounded-2xl border border-primary/10 hover:border-primary/20 transition-all duration-300 bg-card/30 backdrop-blur-md h-64 flex flex-col items-center justify-center">
            <UptimeGraph />
          </div>
          <div className="glass p-6 rounded-2xl border border-primary/10 hover:border-primary/20 transition-all duration-300 bg-card/30 backdrop-blur-md h-64 flex flex-col items-center justify-center">
            <SupportGraph />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.id} 
              className="service-card group hover:scale-105 transition-all duration-300 relative overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <div className="relative mb-6">
                  <Quote className="absolute -top-2 -left-2 w-6 h-6 text-primary/20" />
                  <p className="text-muted-foreground leading-relaxed pl-4">
                    "{testimonial.content}"
                  </p>
                </div>

                <div className="mb-6">
                  <Badge className="bg-primary/10 text-primary border-primary/20 font-semibold">
                    {testimonial.highlight}
                  </Badge>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground text-sm">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs text-muted-foreground mb-2">
                      {testimonial.role}
                    </p>
                    <p className="text-xs font-medium text-foreground mb-2">
                      {testimonial.company}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${getIndustryColor(testimonial.industry)}`}
                      >
                        {testimonial.industry}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="glass p-8 rounded-2xl border border-primary/20 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Join Our Growing Community
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Ready to experience the transformation that thousands of businesses are already enjoying? 
              Let Codora AI help you achieve similar results and take your business to the next level.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-gradient-primary text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105">
                Start Your Success Story
              </button>
              <button className="px-8 py-3 border border-primary/20 text-foreground font-semibold rounded-lg hover:border-primary hover:text-primary transition-all duration-300">
                View More Case Studies
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
