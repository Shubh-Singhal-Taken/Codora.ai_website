import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Handshake, Rocket, Workflow } from "lucide-react";

const steps = [
  {
    icon: Handshake,
    title: "01. Discovery + Architecture",
    description:
      "We map process bottlenecks, data constraints, and the exact decision points your agents should handle.",
  },
  {
    icon: Code2,
    title: "02. Build + Validation",
    description:
      "Codora engineers implement, benchmark, and harden the agent behavior against clear acceptance criteria.",
  },
  {
    icon: Workflow,
    title: "03. Rollout + Optimization",
    description:
      "Deployment into your stack with telemetry, quality monitoring, and ongoing iteration support.",
  },
];

const principles = [
  "Human-in-the-loop safeguards",
  "Security-first integrations",
  "Traceable agent decisions",
  "ROI-aligned rollout milestones",
  "Fast feedback iteration loops",
  "Operational handover readiness",
];

const ProductsSection = () => {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="glass inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            <Rocket className="h-4 w-4" />
            Delivery model
          </div>
          <h2 className="mt-4 text-4xl font-bold text-foreground md:text-5xl">
            From prototype to production
            <span className="block bg-gradient-hero bg-clip-text text-transparent">without getting stuck in pilot mode</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our engagement model balances startup speed with enterprise-level reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-4">
            {steps.map((step) => (
              <article key={step.title} className="service-card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-2 text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="glass rounded-2xl p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">Execution principles</p>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {principles.map((item) => (
                <li key={item} className="service-card px-4 py-3 text-sm text-muted-foreground">{item}</li>
              ))}
            </ul>

            <Button
              variant="hero"
              size="lg"
              className="mt-6 w-full"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Discuss your use case
              <ArrowRight className="h-5 w-5" />
            </Button>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
