import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Code2, Database, Layout, Server } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function Skills() {
  const { t } = useLanguage();

  const skillCategories = [
    {
      titleKey: "skills.frontend",
      icon: Layout,
      skills: ["React", "Vite", "Android Studio", "HTML", "CSS"]
    },
    {
      titleKey: "skills.backend",
      icon: Server,
      skills: ["Node.js", "Python", "Java", "Kotlin", "JavaScript"]
    },
    {
      titleKey: "skills.database",
      icon: Database,
      skills: ["XSQL (XML + SQL)", "MySQL", "SQL", "Firebase"]
    },
    {
      titleKey: "skills.tools",
      icon: Code2,
      skills: ["Bitbucket", "GitHub", "Firebase Hosting", "EmailJS", "Three.js"]
    }
  ];
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">{t("skills.title")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("skills.description")}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{t(category.titleKey)}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.skills.map((skill, skillIndex) => (
                      <li key={skillIndex} className="flex items-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2"></div>
                        <span className="text-muted-foreground">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
