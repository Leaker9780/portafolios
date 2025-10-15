import { Button } from "./ui/button";
import { useLanguage } from "../contexts/LanguageContext";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "es" ? "en" : "es");
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      aria-label="Cambiar idioma"
      className="min-w-[60px]"
    >
      {language === "es" ? "ES" : "EN"}
    </Button>
  );
}
