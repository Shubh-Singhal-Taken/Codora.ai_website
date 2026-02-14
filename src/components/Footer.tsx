import codoraLogo from "@/assets/dark-logo.png";

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="px-6 pb-10 pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="glass rounded-3xl p-8 md:p-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <img src={codoraLogo} alt="Codora AI logo" className="h-11 w-11 object-contain" />
                <div>
                  <p className="font-display text-xl font-semibold text-foreground">Codora AI</p>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Agent Engineering Studio</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                We design and deploy production-ready AI agents that improve throughput, accuracy, and decision speed.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Products</h4>
              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <p>AutoDash</p>
                <p>HackEval</p>
                <p>SmaranAI</p>
                <p>Custom AI systems</p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Navigation</h4>
              <div className="mt-4 space-y-2 text-sm">
                <button className="block text-muted-foreground hover:text-foreground" onClick={() => scrollToSection("about")}>About</button>
                <button className="block text-muted-foreground hover:text-foreground" onClick={() => scrollToSection("services")}>Products</button>
                <button className="block text-muted-foreground hover:text-foreground" onClick={() => scrollToSection("testimonials")}>Outcomes</button>
                <button className="block text-muted-foreground hover:text-foreground" onClick={() => scrollToSection("contact")}>Contact</button>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Contact</h4>
              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <p>codora.ai@gmail.com</p>
                <p>+91 9984845854</p>
                <p>Vrindapuram, Mathura</p>
                <p>Uttar Pradesh, India</p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-border/60 pt-5 text-xs text-muted-foreground md:flex md:items-center md:justify-between">
            <p>© 2026 Codora AI. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Built for outcome-focused AI delivery.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
