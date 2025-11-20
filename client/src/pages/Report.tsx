import { useState, useMemo } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { socialMediaData, websiteAnalysis, competitors } from "@/data/socialMediaData";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import OverviewSection from "@/components/sections/OverviewSection";
import SocialMediaSection from "@/components/sections/SocialMediaSection";
import WebsiteAnalysisSection from "@/components/sections/WebsiteAnalysisSection";
import ContentSuggestionsSection from "@/components/sections/ContentSuggestionsSection";
import Footer from "@/components/Footer";

type Section = "overview" | "social" | "website" | "content";

export default function Report() {
  const { language, isArabic } = useLanguage();
  const [activeSection, setActiveSection] = useState<Section>("overview");

  const sectionTitles = {
    overview: {
      en: "Overall Report",
      ar: "التقرير العام",
    },
    social: {
      en: "Social Media Analysis",
      ar: "تحليل وسائل التواصل الاجتماعي",
    },
    website: {
      en: "Website Analysis",
      ar: "تحليل الموقع الإلكتروني",
    },
    content: {
      en: "Content Suggestions",
      ar: "اقتراحات المحتوى",
    },
  };

  return (
    <div
      className={`min-h-screen bg-background text-foreground flex flex-col ${
        isArabic ? "rtl" : "ltr"
      }`}
    >
      <Header language={language} />
      <Navigation
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        language={language}
      />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Section Title */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-center mb-2">
            {sectionTitles[activeSection][language]}
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-red-600 to-gray-500 mx-auto"></div>
        </div>

        {/* Content Sections */}
        {activeSection === "overview" && (
          <OverviewSection language={language} data={socialMediaData} />
        )}
        {activeSection === "social" && (
          <SocialMediaSection language={language} data={socialMediaData} />
        )}
        {activeSection === "website" && (
          <WebsiteAnalysisSection language={language} data={websiteAnalysis} />
        )}
        {activeSection === "content" && (
          <ContentSuggestionsSection language={language} />
        )}

      </main>

      <Footer language={language} />
    </div>
  );
}
