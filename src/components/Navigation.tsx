import { Facebook, Twitter, Instagram } from "lucide-react";

export const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 md:py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="text-3xl font-bold tracking-tight">
          <span className="text-foreground">Z</span>
          <span className="text-primary">OO</span>
          <span className="text-foreground">N</span>
        </div>
        
        <div className="flex items-center gap-6">
          <a
            href="#about"
            className="text-foreground hover:text-primary transition-colors hidden md:block"
          >
            About Us
          </a>
          
          <div className="flex gap-4">
            <a
              href="#"
              className="text-foreground hover:text-primary transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-foreground hover:text-primary transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
