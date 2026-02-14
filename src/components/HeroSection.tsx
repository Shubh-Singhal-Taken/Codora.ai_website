import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, CalendarClock, Gauge, LayoutDashboard, Sparkles } from "lucide-react";
import heroFallbackImage from "@/assets/img1.jpeg";

const productPillars = [
  { name: "AutoDash", desc: "Data to dashboards in seconds", icon: LayoutDashboard },
  { name: "HackEval", desc: "Bias-aware project scoring", icon: Gauge },
  { name: "SmaranAI", desc: "Voice-native scheduling agent", icon: CalendarClock },
];

const proofStats = [
  { label: "Customer teams onboarded", value: "10+" },
  { label: "Workflow automations live", value: "20+" },
  { label: "Observed uptime benchmark", value: "91.9%" },
];

const HeroSection = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-32 sm:pt-36">
      <div className="pointer-events-none absolute inset-0">
        <video className="hero-video-bg absolute inset-0 h-full w-full object-cover opacity-35" autoPlay loop muted playsInline preload="auto">
          <source src="/videos/hero-video.mp4" type="video/mp4" />
        </video>
        <img src={heroFallbackImage} alt="AI background" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/75 to-background" />
        <div className="absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-secondary/20 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            Production-grade AI agents
          </div>

          <h1 className="font-display mt-6 text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-7xl">
            Intelligent agents that
            <span className="block bg-gradient-hero bg-clip-text text-transparent">reduce friction in real operations</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-xl">
            Codora designs and deploys AI systems for high-leverage workflows, from automated dashboards to fair
            evaluation engines and voice-powered scheduling.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="hero" size="xl" className="group sm:w-auto" onClick={() => scrollTo("services")}>
              Explore products
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="xl" className="sm:w-auto" onClick={() => scrollTo("contact")}>Book strategy call</Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {proofStats.map((item) => (
              <div key={item.label} className="glass rounded-2xl px-4 py-4">
                <p className="font-display text-2xl font-semibold text-foreground">{item.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="glass rounded-3xl p-6 md:p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Mission console</p>
              <h3 className="font-display mt-1 text-2xl font-semibold text-foreground">Codora Agent Suite</h3>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Bot className="h-6 w-6" />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {productPillars.map((item) => (
              <div key={item.name} className="service-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-3 h-2 rounded-full bg-muted/60">
                  <div className="h-full rounded-full bg-gradient-primary" style={{ width: item.name === "AutoDash" ? "92%" : item.name === "HackEval" ? "88%" : "85%" }} />
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
};

export default HeroSection;
