import { Button } from "@/components/ui/button";
import { Globe, Users, Lightbulb } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

type Section = "overview" | "social" | "website" | "content";

interface NavigationProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
  language: "en" | "ar";
}

export default function Navigation({
  activeSection,
  onSectionChange,
  language,
}: NavigationProps) {
  const { setLanguage } = useLanguage();

  const sections = [
    {
      id: "overview" as Section,
      label: { en: "Overview", ar: "نظرة عامة" },
      icon: Globe,
    },
    {
      id: "social" as Section,
      label: { en: "Social Media", ar: "وسائل التواصل" },
      icon: Users,
    },
    {
      id: "website" as Section,
      label: { en: "Website", ar: "الموقع الإلكتروني" },
      icon: Globe,
    },
    {
      id: "content" as Section,
      label: { en: "Content", ar: "المحتوى" },
      icon: Lightbulb,
    },
  ];

  const handleLanguageChange = (lang: "en" | "ar") => {
    setLanguage(lang);
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between py-4 flex-wrap gap-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
          {/* Main Navigation */}
          <div className={`flex gap-2 flex-wrap ${language === "ar" ? "flex-row-reverse" : ""}`}>
            {sections.map((section) => (
              <Button
                key={section.id}
                variant={activeSection === section.id ? "default" : "outline"}
                onClick={() => onSectionChange(section.id)}
                className="gap-2"
              >
                <section.icon className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {section.label[language]}
                </span>
              </Button>
            ))}
          </div>

          {/* Language Toggle */}
          <div className={`flex gap-2 ${language === "ar" ? "flex-row-reverse" : ""}`}>
            <Button
              variant={language === "en" ? "default" : "outline"}
              onClick={() => handleLanguageChange("en")}
              size="sm"
            >
              EN
            </Button>
            <Button
              variant={language === "ar" ? "default" : "outline"}
              onClick={() => handleLanguageChange("ar")}
              size="sm"
            >
              العربية
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
