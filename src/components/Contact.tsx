import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Mail, MessageSquare, User } from "lucide-react";
import { useState, useRef } from "react";
import { toast } from "sonner";
import emailjs from "emailjs-com";
import { useLanguage } from "../contexts/LanguageContext";

export function Contact() {
  const { t } = useLanguage();
  const form = useRef<HTMLFormElement>(null);

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setLoading(true);

    emailjs
      .sendForm(
        "service_dmg4nrt", 
        "template_lrwe5hb", 
        form.current,
        "wEnfdbsWT5KhPU1Mf"
      )
      .then(
        () => {
          toast.success(t("contact.successMessage") || "✅ Mensaje enviado correctamente");
          form.current?.reset();
        },
        (error) => {
          console.error("Error al enviar:", error);
          toast.error("❌ Hubo un error al enviar el mensaje.");
        }
      )
      .finally(() => setLoading(false));
  };

  return (
    <section id="contacto" className="py-20 px-4 bg-secondary/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">{t("contact.title")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("contact.description")}
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t("contact.formTitle")}</CardTitle>
            <CardDescription>{t("contact.formDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <form ref={form} onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {t("contact.name")}
                </label>
                <Input
                  id="name"
                  name="user_name"
                  placeholder={t("contact.namePlaceholder")}
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  {t("contact.email")}
                </label>
                <Input
                  id="email"
                  name="user_email"
                  type="email"
                  placeholder={t("contact.emailPlaceholder")}
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  {t("contact.message")}
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder={t("contact.messagePlaceholder")}
                  rows={5}
                  required
                />
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? t("contact.sending") || "Enviando..." : t("contact.submit")}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
