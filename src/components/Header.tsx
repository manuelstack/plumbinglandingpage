import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import logo from "@/assets/logo.png";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Expert Plumbing Logo" className="h-12 w-12" />
            <div>
              <h1 className="text-2xl font-bold text-primary">Expert Plumbing</h1>
              <p className="text-xs text-muted-foreground">Professional Service Since 2004</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-foreground hover:text-primary transition-colors font-medium">
              Services
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors font-medium">
              About
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors font-medium">
              Contact
            </a>
            <Button className="bg-accent hover:bg-accent/90">
              <Phone className="mr-2 h-4 w-4" />
              (555) 123-4567
            </Button>
          </nav>

          <Button className="md:hidden bg-accent hover:bg-accent/90" size="sm">
            <Phone className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
