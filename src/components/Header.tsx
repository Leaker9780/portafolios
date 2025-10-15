import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "../contexts/LanguageContext";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={scrollToTop}
            className="transition-opacity hover:opacity-80"
          >
            <span>{t("header.portfolio")}</span>
          </button>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button 
              onClick={scrollToTop}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("header.home")}
            </button>
            <button 
              onClick={() => scrollToSection("proyectos")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("header.projects")}
            </button>
            <button 
              onClick={() => scrollToSection("contacto")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("header.contact")}
            </button>
            <Button onClick={() => scrollToSection("contacto")} size="sm">
              {t("header.letsTalk")}
            </Button>
            <div className="flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </nav>
          
          {/* Mobile Menu Button and Toggles */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <button 
              className="p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 py-4 border-t border-border flex flex-col gap-4">
            <button 
              onClick={scrollToTop}
              className="text-muted-foreground hover:text-foreground transition-colors text-left"
            >
              {t("header.home")}
            </button>
            <button 
              onClick={() => scrollToSection("proyectos")}
              className="text-muted-foreground hover:text-foreground transition-colors text-left"
            >
              {t("header.projects")}
            </button>
            <button 
              onClick={() => scrollToSection("contacto")}
              className="text-muted-foreground hover:text-foreground transition-colors text-left"
            >
              {t("header.contact")}
            </button>
            <Button onClick={() => scrollToSection("contacto")} size="sm" className="w-full">
              {t("header.letsTalk")}
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
