import { APP_LOGO } from "@/const";

export default function Header({ language }: { language: "en" | "ar" }) {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-6">
        <div className={`flex items-center justify-center gap-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
          <img src={APP_LOGO} alt="Ezdan Real Estate" className="h-20 w-auto" />
          <div className={language === "ar" ? "text-right" : ""}>
            <h1 className="text-3xl font-bold text-gray-800">
              {language === "en" ? "Digital Marketing Report" : "تقرير التسويق الرقمي"}
            </h1>
            <p className="text-gray-600 text-sm">
              October 20 - November 18, 2025
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
