import { ProjectCard } from "./ProjectCard";
import { useLanguage } from "../contexts/LanguageContext";

export function Projects() {
  const { t } = useLanguage();

  const projects = [
    {
      titleKey: "projects.ecommerce.title",
      descriptionKey: "projects.ecommerce.description",
      image: "/AdoVerse.png",
      technologies: ["Vite", "SQL", "Firebase Hosting"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com"
    },
    {
      titleKey: "projects.taskapp.title",
      descriptionKey: "projects.taskapp.description",
      image: "/petshop.png",
      technologies: ["Kotlin", "Firebase Database", "Android Studio", "Firebase Hosting"],
      githubUrl: "https://github.com/Leaker9780/petshop",
      liveUrl: "https://marvelapp.com/prototype/g0ej36g/screen/97083570"
    },
    {
      titleKey: "projects.dashboard.title",
      descriptionKey: "projects.dashboard.description",
      image: "/Alquiler.png",
      technologies: ["React", "Firebase"],
      githubUrl: "https://github.com/Leaker9780/crud_autos",
      liveUrl: "https://alquiler-e895f.web.app/"
    }
  ];
  return (
    <section id="proyectos" className="py-20 px-4 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">{t("projects.title")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("projects.description")}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard 
              key={index}
              title={t(project.titleKey)}
              description={t(project.descriptionKey)}
              image={project.image}
              technologies={project.technologies}
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
