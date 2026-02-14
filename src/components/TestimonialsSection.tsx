import { Badge } from "@/components/ui/badge";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sandeep",
    role: "Oracle HCM Engineer",
    company: "TechFlow Innovations",
    industry: "Software Development",
    avatar: "SA",
    content:
      "Codora cut our delivery cycle by 40%. The team now spends far more time on architecture and far less on repetitive execution.",
    highlight: "40% faster delivery",
  },
  {
    id: 2,
    name: "Knee Lathur",
    role: "VP Operations",
    company: "Pacific Corporate Ltd.",
    industry: "Logistics & Supply Chain",
    avatar: "KL",
    content:
      "Response times improved by 60% and manual errors dropped significantly. The automation quality is consistent and reliable.",
    highlight: "60% faster response",
  },
  {
    id: 3,
    name: "Dr. Emily Watson",
    role: "Research Director",
    company: "BioTech Innovations",
    industry: "Healthcare & Research",
    avatar: "EW",
    content:
      "Codora's AI support accelerated our research process by months while maintaining confidence in our evaluation quality.",
    highlight: "Months saved",
  },
];

const TestimonialsSection = () => {
  const marqueeTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="glass inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            <Quote className="h-4 w-4" />
            Outcomes
          </div>
          <h2 className="mt-4 text-4xl font-bold text-foreground md:text-5xl">
            Teams trust Codora for
            <span className="block bg-gradient-hero bg-clip-text text-transparent">mission-critical automation</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real client feedback from engineering, operations, and research teams deploying Codora agents.
          </p>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />
          <div className="overflow-hidden">
            <div className="testimonials-marquee-track">
              {marqueeTestimonials.map((item, index) => (
                <article
                  key={`${item.id}-${index}`}
                  aria-hidden={index >= testimonials.length}
                  className="service-card mr-6 w-[min(88vw,40rem)] shrink-0 p-6 sm:w-[35rem]"
                >
                  <div className="mb-4 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={`${item.id}-${index}`} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>

                  <p className="relative pl-5 text-sm leading-relaxed text-muted-foreground">
                    <Quote className="absolute -left-1 top-0 h-5 w-5 text-primary/40" />
                    {item.content}
                  </p>

                  <Badge className="mt-5 bg-primary/15 text-primary">{item.highlight}</Badge>

                  <div className="mt-5 flex items-start gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-primary text-sm font-semibold text-background">
                      {item.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.role}</p>
                      <p className="text-xs text-muted-foreground">{item.company}</p>
                      <Badge variant="outline" className="mt-2 border-primary/30 bg-primary/10 text-[10px] text-primary">
                        {item.industry}
                      </Badge>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="glow-border mt-10 rounded-2xl px-6 py-8 text-center">
          <h3 className="font-display text-2xl font-semibold text-foreground">Want outcomes like these?</h3>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            We can run a short audit and identify your first high-impact AI workflow.
          </p>
          <button
            className="btn-primary-cta mt-6"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Start your audit
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
