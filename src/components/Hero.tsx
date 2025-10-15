import { Button } from "./ui/button";
import { Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function Hero() {
  const { t } = useLanguage();
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-20 bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="max-w-4xl mx-auto text-center w-full">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-primary/70 p-1">
            <div className="w-full h-full rounded-full overflow-hidden bg-background">
              <img
                src="/perfil.png"
                alt="Foto de Luis Rocha"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <h1 className="mb-4">{t("hero.greeting")}</h1>
          <h2 className="text-muted-foreground mb-6">
            {t("hero.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            {t("hero.description")}
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <Button onClick={() => scrollToSection("proyectos")} size="lg">
            {t("hero.viewProjects")}
          </Button>
          <Button onClick={() => scrollToSection("contacto")} variant="outline" size="lg">
            {t("hero.contact")}
          </Button>
        </div>

        <div className="flex gap-4 justify-center">
          <a
            href="https://github.com/Leaker9780"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-secondary hover:bg-accent transition-colors"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/luis-fabian-rocha-chacaltana-462359244/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-secondary hover:bg-accent transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:lrocha9780@email.com"
            className="p-3 rounded-full bg-secondary hover:bg-accent transition-colors"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
