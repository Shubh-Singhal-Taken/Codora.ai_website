import { Brain, Infinity, Shield, Zap } from "lucide-react";
import { AgentsGraph, SupportGraph, UptimeGraph } from "./StatsGraphs";

const features = [
  {
    icon: Brain,
    title: "Context-Aware Reasoning",
    description: "Agents process business context, constraints, and priorities instead of simple prompt chains.",
  },
  {
    icon: Zap,
    title: "Rapid Delivery Cycles",
    description: "Focused sprint execution from scope definition to production activation.",
  },
  {
    icon: Shield,
    title: "Reliability + Governance",
    description: "Security-conscious architecture with human oversight built into core flows.",
  },
  {
    icon: Infinity,
    title: "Scale With Confidence",
    description: "Designed for progression from a single use case to organization-wide automation.",
  },
];

const AboutSection = () => {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-primary">About Codora</p>
          <h2 className="mt-3 text-4xl font-bold text-foreground md:text-5xl">
            Built for teams running
            <span className="block bg-gradient-hero bg-clip-text text-transparent">high-stakes workflows</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            We merge practical AI engineering with product thinking to create systems that teams can adopt and trust.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <article className="service-card p-7 md:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">Our mission</p>
            <h3 className="font-display mt-2 text-3xl font-semibold text-foreground">Make expert-grade AI deployment practical</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Codora helps organizations translate ambition into reliable AI operations. We focus on measurable execution,
              strict quality loops, and smooth integration into existing decision systems.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="glass rounded-xl px-4 py-3 text-sm font-medium text-foreground">Agent strategy</div>
              <div className="glass rounded-xl px-4 py-3 text-sm font-medium text-foreground">Workflow integration</div>
              <div className="glass rounded-xl px-4 py-3 text-sm font-medium text-foreground">Outcome tracking</div>
            </div>
          </article>

          <aside className="glass rounded-2xl p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">Engagement profile</p>
            <ul className="mt-4 space-y-3">
              <li className="service-card px-4 py-3 text-sm text-muted-foreground">Senior engineers with direct delivery ownership</li>
              <li className="service-card px-4 py-3 text-sm text-muted-foreground">Fast iteration with production reliability standards</li>
              <li className="service-card px-4 py-3 text-sm text-muted-foreground">Clear handoff and long-term support options</li>
            </ul>
          </aside>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <article key={feature.title} className="service-card p-6">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <feature.icon className="h-5 w-5" />
              </div>
              <h4 className="font-display text-lg font-semibold text-foreground">{feature.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="glass h-64 rounded-2xl p-6"><AgentsGraph /></div>
          <div className="glass h-64 rounded-2xl p-6"><UptimeGraph /></div>
          <div className="glass h-64 rounded-2xl p-6"><SupportGraph /></div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
