import { Button } from "@/components/ui/button";
import { BarChart3, MessageSquare, Workflow } from "lucide-react";

const products = [
  {
    icon: MessageSquare,
    title: "AutoDash",
    subtitle: "Automatic dashboards from your data",
    description:
      "Turns fragmented datasets into clean dashboards, narratives, and export-ready reporting in seconds.",
    highlights: ["Unified data ingestion", "Auto visual storytelling", "One-click board export"],
  },
  {
    icon: Workflow,
    title: "HackEval",
    subtitle: "Fair and transparent evaluation engine",
    description:
      "Standardizes judging with configurable rubrics, explainable scoring, and instant project feedback.",
    highlights: ["Bias-aware ranking", "AI-assisted scoring", "Automated result reports"],
    featured: true,
  },
  {
    icon: BarChart3,
    title: "SmaranAI",
    subtitle: "Voice-native calendar assistant",
    description:
      "Schedules, updates, and reminds via natural voice interactions, with context-aware decision support.",
    highlights: ["Natural speech commands", "Cross-platform syncing", "Proactive reminders"],
  },
];

const ServicesSection = () => {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-primary">Flagship Products</p>
          <h2 className="mt-3 text-4xl font-bold text-foreground md:text-5xl">
            Productized AI agents for
            <span className="block bg-gradient-hero bg-clip-text text-transparent">real operations teams</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Each product is engineered around a high-friction operational problem and optimized for quick adoption.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.title} className={`service-card p-7 ${product.featured ? "lg:scale-[1.02] lg:border-primary/50" : ""}`}>
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <product.icon className="h-6 w-6" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary">{product.subtitle}</p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-foreground">{product.title}</h3>
              <p className="mt-4 text-muted-foreground">{product.description}</p>
              <ul className="mt-5 space-y-2">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="glow-border mt-10 rounded-2xl px-6 py-9 text-center">
          <h3 className="font-display text-2xl font-semibold text-foreground md:text-3xl">Need a domain-specific AI agent?</h3>
          <p className="mx-auto mt-3 max-w-3xl text-muted-foreground">
            We build custom automation systems for product, ops, and evaluation workflows with clear delivery milestones.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="glow" size="lg" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
              Start consultation
            </Button>
            <Button variant="outline" size="lg" onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}>
              View delivery model
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
