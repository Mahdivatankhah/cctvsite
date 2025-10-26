import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <h1 className="text-xl sm:text-2xl font-bold text-primary">
              cctv.roozdar
            </h1>
            
            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => scrollToSection("portfolio")}
                className="text-sm font-medium text-slate-300 hover:text-primary transition-colors"
                data-testid="link-portfolio"
              >
                خدمات
              </button>
              <button
                onClick={() => scrollToSection("team")}
                className="text-sm font-medium text-slate-300 hover:text-primary transition-colors"
                data-testid="link-team"
              >
                تیم ما
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-sm font-medium text-slate-300 hover:text-primary transition-colors"
                data-testid="link-contact"
              >
                تماس با ما
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button
              onClick={() => scrollToSection("contact")}
              size="sm"
              data-testid="button-contact-nav"
            >
              <Phone className="h-4 w-4 ml-2" />
              تماس با ما
            </Button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-primary"
            data-testid="button-menu-toggle"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 border-t border-primary/20 mt-2 pt-4">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("portfolio")}
                className="text-right text-sm font-medium text-slate-300 hover:text-primary transition-colors py-2"
                data-testid="link-portfolio-mobile"
              >
                خدمات
              </button>
              <button
                onClick={() => scrollToSection("team")}
                className="text-right text-sm font-medium text-slate-300 hover:text-primary transition-colors py-2"
                data-testid="link-team-mobile"
              >
                تیم ما
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-right text-sm font-medium text-slate-300 hover:text-primary transition-colors py-2"
                data-testid="link-contact-mobile"
              >
                تماس با ما
              </button>
              <Button
                onClick={() => scrollToSection("contact")}
                className="w-full"
                data-testid="button-contact-nav-mobile"
              >
                <Phone className="h-4 w-4 ml-2" />
                تماس با ما
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
