import { Brain, Zap, Shield, Infinity } from "lucide-react";
import ParallaxBanner from "./ui/ParallaxBanner";
import { AgentsGraph, UptimeGraph, SupportGraph } from "./StatsGraphs";
import img2 from "@/assets/img2.jpeg";

const AboutSection = () => {
  const features = [
    {
      icon: Brain,
      title: "Advanced Intelligence",
      description: "Our AI agents leverage cutting-edge machine learning and neural networks to deliver human-like decision making."
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Deploy and scale AI solutions instantly with our optimized infrastructure and real-time processing capabilities."
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade security protocols ensure your data and AI agents operate with complete privacy and protection."
    },
    {
      icon: Infinity,
      title: "Infinite Scalability",
      description: "From startups to Fortune 500 companies, our AI agents scale seamlessly with your business growth."
    }
  ];

  return (
    <section className="bg-background overflow-hidden">
      {/* Header */}
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto text-center animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="bg-gradient-primary bg-clip-text text-transparent">Codora AI</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're pioneering the future of artificial intelligence by creating intelligent agents
            that don't just automate tasks—they think, learn, and evolve with your business.
          </p>
        </div>
      </div>

      {/* Parallax Banner */}
      <ParallaxBanner 
        imageSrc={img2} 
        alt="About Codora AI" 
        height="h-[600px]"
        speed={-0.3}
        overlayOpacity={0.3}
      >
        <div className="w-full max-w-4xl mx-auto px-4 animate-slide-up">
          <div className="backdrop-blur-md bg-black/55 p-8 md:p-12 rounded-2xl shadow-2xl border border-white/10 transform transition-all hover:scale-[1.01] duration-500">
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight drop-shadow-sm">
              Our Mission
            </h3>
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-light tracking-wide">
              At Codora.ai, our mission is to deliver expert-built AI agents and tools that automate complex tasks, streamline decision-making, and scale effortlessly — starting with our intelligent hackathon evaluation platform. We bridge deep AI expertise with agile freelance execution to make powerful, production-ready AI accessible to all.
            </p>
          </div>
        </div>
      </ParallaxBanner>

      <div className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="service-card rounded-xl p-6 text-center group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-6 flex justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h4 className="text-xl font-semibold mb-4 text-foreground">
                  {feature.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass p-6 rounded-2xl border border-primary/10 hover:border-primary/20 transition-all duration-300 bg-card/30 backdrop-blur-md h-64 flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <AgentsGraph />
            </div>
            <div className="glass p-6 rounded-2xl border border-primary/10 hover:border-primary/20 transition-all duration-300 bg-card/30 backdrop-blur-md h-64 flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <UptimeGraph />
            </div>
            <div className="glass p-6 rounded-2xl border border-primary/10 hover:border-primary/20 transition-all duration-300 bg-card/30 backdrop-blur-md h-64 flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <SupportGraph />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
