import codoraLogoDark from "@/assets/dark-logo.png";

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-card/30 border-t border-border/50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section with uploaded logo */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src={codoraLogoDark}
                alt="Codora AI Logo" 
                className="w-10 h-10 object-contain transition-all duration-300"
              />
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Codora AI
              </span>
            </div>
            <p className="text-muted-foreground">
              Building the future with intelligent agents that transform businesses worldwide.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Services</h4>
            <div className="space-y-2">
              <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                Customer Support Agents
              </p>
              <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                Workflow Automation
              </p>
              <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                Analytics Agents
              </p>
              <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                Security Monitoring
              </p>
              <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                Custom Solutions
              </p>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Company</h4>
            <div className="space-y-2">
              <button 
                onClick={() => scrollToSection('about')}
                className="block text-left text-muted-foreground hover:text-primary transition-colors"
              >
                About Us
              </button>
              <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                Careers
              </p>
              <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                Blog
              </p>
              <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                Case Studies
              </p>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block text-left text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Resources</h4>
            <div className="space-y-2">
              <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                Documentation
              </p>
              <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                API Reference
              </p>
              <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                Support Center
              </p>
              <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                Privacy Policy
              </p>
              <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                Terms of Service
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-muted-foreground text-sm">
            © 2025 Codora AI. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm mt-4 md:mt-0">
            Powered by cutting-edge artificial intelligence
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;