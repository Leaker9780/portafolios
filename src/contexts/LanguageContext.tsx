import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "es" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  es: {
    // Header
    "header.portfolio": "Mi Portafolio",
    "header.home": "Inicio",
    "header.projects": "Proyectos",
    "header.contact": "Contacto",
    "header.letsTalk": "Hablemos",
    
    // Hero
    "hero.greeting": "Hola, soy Luis Rocha",
    "hero.title": "Desarrollador y estudiante de 10mo ciclo de la carrera de Ingeniería de Sistemas",
    "hero.description": "Desarrollador con experiencia en React, Firebase, JavaScript, y SQL. Enfocado en construir soluciones escalables, seguras y centradas en la experiencia del usuario.",
    "hero.viewProjects": "Ver Proyectos",
    "hero.contact": "Contactar",
    
    // Projects
    "projects.title": "Mis Proyectos",
    "projects.description": "Una selección de proyectos en los que he trabajado, demostrando diferentes tecnologías y habilidades.",
    "projects.ecommerce.title": "Plataforma E-Commerce Adoverse",
    "projects.ecommerce.description": "Plataforma completa de comercio electrónico con carrito de compras, sistema de pagos y panel administrativo.",
    "projects.taskapp.title": "App de un pet shop (Perritos Pansones)",
    "projects.taskapp.description": "Aplicación móvil para la venta de un productos dirigidos para mascotas, con carrito de compras y panel diferenciado para usuarios.",
    "projects.dashboard.title": "Plataforma web para la gestión de alquiler de autos (Actualización en progreso)",
    "projects.dashboard.description": "Plataforma web para optimizar la gestion de alquiler de autos en una empresa, mostrando asi mejoras en diferentes dimensiones evaluadas",
    "projects.nutricion.title": "Plataforma web Vital Nutrición",
    "projects.nutricion.description": "Plataforma web para una nutricionista, con formulario de contacto y sistema de agendamiento de citas.",
    "projects.portafolios.title": "Portafolios personal",
    "projects.portafolios.description": "Mi portafolio, mostrando mis proyectos y habilidades de una manera interactiva.",
    "projects.code": "Código",
    "projects.demo": "Ver Demo",
    
    // Skills
    "skills.title": "Habilidades Técnicas",
    "skills.description": "Tecnologías y herramientas con las que trabajo para crear soluciones robustas y escalables.",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend",
    "skills.database": "Base de Datos",
    "skills.tools": "Herramientas",
    
    // Contact
    "contact.title": "Contáctame",
    "contact.description": "Desde aqui puedes enviarme un mensaje directamente. Enviame un mensaje y me pondré en contacto lo antes posible.",
    "contact.formTitle": "Envíame un mensaje",
    "contact.formDescription": "Completa el formulario y me pondré en contacto pronto.",
    "contact.name": "Nombre",
    "contact.namePlaceholder": "Tu nombre",
    "contact.email": "Email",
    "contact.emailPlaceholder": "tu@email.com",
    "contact.message": "Mensaje",
    "contact.messagePlaceholder": "Escribe tu mensaje aquí...",
    "contact.submit": "Enviar Mensaje",
    "contact.successMessage": "¡Mensaje enviado! Te responderé pronto.",
    
    // Footer
    "footer.rights": "Todos los derechos reservados.",
    
    // Theme
    "theme.toggle": "Cambiar tema"
  },
  en: {
    // Header
    "header.portfolio": "My Portfolio",
    "header.home": "Home",
    "header.projects": "Projects",
    "header.contact": "Contact",
    "header.letsTalk": "Let's Talk",
    
    // Hero
    "hero.greeting": "Hi, I'm Luis Rocha",
    "hero.title": "10th Cycle Systems Engineering Student Developer",
    "hero.description": "Developer with experience in React, Firebase, JavaScript, and SQL. Focused on building scalable, secure solutions centered on the user experience.",
    "hero.viewProjects": "View Projects",
    "hero.contact": "Contact",
    
    // Projects
    "projects.title": "My Projects",
    "projects.description": "A selection of projects I've worked on, showcasing different technologies and skills.",
    "projects.ecommerce.title": "E-Commerce Platform Adoverse",
    "projects.ecommerce.description": "Complete e-commerce platform with shopping cart, payment system and admin panel.",
    "projects.taskapp.title": "Pet shop App (Perritos Pansones)",
    "projects.taskapp.description": "Mobile application for the sale of pet products, with shopping cart and separate user panel.",
    "projects.dashboard.title": "Web platform for car rental management (In Progress)",
    "projects.dashboard.description": "Web platform to optimize car rental management in a company, thus showing improvements in different evaluated dimensions.",
    "projects.nutricion.title": "Plataforma web Vital Nutrición",
    "projects.nutricion.description": "Web platform for a nutritionist, with contact form and appointment scheduling system.",
    "projects.portafolios.title": "Personal Portfolio",
    "projects.portafolios.description": "My portfolio, showcasing my projects and skills in an interactive way.",
    "projects.code": "Code",
    "projects.demo": "View Demo",
    
    // Skills
    "skills.title": "Technical Skills",
    "skills.description": "Technologies and tools I work with to create robust and scalable solutions.",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend",
    "skills.database": "Database",
    "skills.tools": "Tools",
    
    // Contact
    "contact.title": "Contact Me",
    "contact.description": "From here you can send me a message directly. Send me a message and I'll get in touch with you as soon as possible.",
    "contact.formTitle": "Send me a message",
    "contact.formDescription": "Fill out the form and I'll get in touch soon.",
    "contact.name": "Name",
    "contact.namePlaceholder": "Your name",
    "contact.email": "Email",
    "contact.emailPlaceholder": "your@email.com",
    "contact.message": "Message",
    "contact.messagePlaceholder": "Write your message here...",
    "contact.submit": "Send Message",
    "contact.successMessage": "Message sent! I'll respond soon.",
    
    // Footer
    "footer.rights": "All rights reserved.",
    
    // Theme
    "theme.toggle": "Toggle theme"
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language | null;
    if (savedLanguage) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.es] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
