import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import codoraLogo from "@/assets/dark-logo.png";

const navItems = [
  { label: "About", id: "about" },
  { label: "Products", id: "services" },
  { label: "Delivery", id: "products" },
  { label: "Proof", id: "testimonials" },
  { label: "Team", id: "team" },
  { label: "Contact", id: "contact" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const run = () => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(run, 120);
    } else {
      run();
    }

    setIsOpen(false);
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5">
      <div className={`navbar-glass mx-auto max-w-7xl rounded-2xl px-4 md:px-6 ${isScrolled ? "navbar-scrolled" : ""}`}>
        <div className="flex h-16 items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="group flex items-center gap-3"
            aria-label="Go to homepage"
          >
            <img src={codoraLogo} alt="Codora AI logo" className="h-10 w-10 object-contain" />
            <div className="text-left leading-tight">
              <p className="font-display text-sm font-semibold tracking-tight text-foreground">Codora AI</p>
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Agent Engineering Studio</p>
            </div>
          </button>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-muted-foreground transition hover:text-primary"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <Button variant="outline" size="sm" onClick={() => scrollToSection("services")}>See products</Button>
            <Button variant="glow" size="sm" onClick={() => scrollToSection("contact")}>Book a call</Button>
          </div>

          <button
            onClick={() => setIsOpen((open) => !open)}
            className="rounded-lg border border-primary/30 bg-card/60 p-2 text-foreground lg:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div className={`overflow-hidden transition-all duration-300 lg:hidden ${isOpen ? "max-h-96 pb-4 opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="glass animate-slide-down rounded-xl p-3">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="rounded-lg px-3 py-2 text-left text-sm text-muted-foreground transition hover:bg-primary/10 hover:text-primary"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-3 grid gap-2">
              <Button variant="outline" size="sm" onClick={() => scrollToSection("services")}>See products</Button>
              <Button variant="glow" size="sm" onClick={() => scrollToSection("contact")}>Book a call</Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
