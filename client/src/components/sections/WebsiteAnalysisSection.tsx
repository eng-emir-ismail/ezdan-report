import { Card } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, AlertTriangle } from "lucide-react";
import { websiteAnalysis } from "@/data/socialMediaData";

interface WebsiteAnalysisSectionProps {
  language: "en" | "ar";
  data: typeof websiteAnalysis;
}

export default function WebsiteAnalysisSection({
  language,
  data,
}: WebsiteAnalysisSectionProps) {
  return (
    <div className={`space-y-8 ${language === "ar" ? "text-right" : ""}`}>
      {/* Issues */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold">
          {language === "en" ? "Current Issues" : "المشاكل الحالية"}
        </h3>

        {data.issues.map((issue, idx) => (
          <Card
            key={idx}
            className={`p-6 border-l-4 ${
              issue.severity === "high"
                ? "border-l-red-600 bg-red-50"
                : "border-l-yellow-600 bg-yellow-50"
            }`}
          >
            <div className={`flex gap-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
              {issue.severity === "high" ? (
                <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              ) : (
                <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
              )}
              <div className="flex-1">
                <h4
                  className={`font-bold mb-2 ${
                    issue.severity === "high"
                      ? "text-red-900"
                      : "text-yellow-900"
                  }`}
                >
                  {issue.title[language]}
                </h4>
                <p
                  className={
                    issue.severity === "high"
                      ? "text-red-800"
                      : "text-yellow-800"
                  }
                >
                  {issue.description[language]}
                </p>
                {issue.severity === "high" && (
                  <span className="inline-block mt-3 px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded">
                    {language === "en" ? "High Priority" : "أولوية عالية"}
                  </span>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recommendations */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold">
          {language === "en" ? "Recommendations" : "التوصيات"}
        </h3>

        {data.recommendations.map((rec, idx) => (
          <Card key={idx} className="p-6 border-l-4 border-l-green-600 bg-green-50">
            <div className={`flex gap-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h4 className="font-bold mb-2 text-green-900">
                  {rec.title[language]}
                </h4>
                <p className="text-green-800">{rec.description[language]}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>



      {/* Action Plan */}
      <Card className="p-8 bg-blue-50 border-blue-200">
        <h3 className="text-2xl font-bold mb-6 text-blue-900">
          {language === "en" ? "Practical Steps" : "خطوات عملية"}
        </h3>

        <div className="space-y-4">
          <div className={`flex gap-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <h4 className="font-bold text-blue-900 mb-1">
                {language === "en"
                  ? "Hire SEO & AEO Specialist"
                  : "توظيف متخصص في تحسين محركات البحث"}
              </h4>
              <p className="text-blue-800">
                {language === "en"
                  ? "Engage a freelance expert for 3-6 months to restructure the website and optimize for search engines"
                  : "استئجار خبير مستقل لمدة 3-6 أشهر لإعادة هيكلة الموقع وتحسينه لمحركات البحث"}
              </p>
            </div>
          </div>

          <div className={`flex gap-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <h4 className="font-bold text-blue-900 mb-1">
                {language === "en"
                  ? "Restructure Website Pages"
                  : "إعادة هيكلة صفحات الموقع"}
              </h4>
              <p className="text-blue-800">
                {language === "en"
                  ? "Convert filter-based structure to proper hierarchical pages with unique titles, URLs, and meta descriptions"
                  : "تحويل الهيكل القائم على المرشحات إلى صفحات هرمية مناسبة بعناوين وعناوين URL وأوصاف وصفية فريدة"}
              </p>
            </div>
          </div>

          <div className={`flex gap-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              3
            </div>
            <div>
              <h4 className="font-bold text-blue-900 mb-1">
                {language === "en"
                  ? "Expand Content"
                  : "توسيع المحتوى"}
              </h4>
              <p className="text-blue-800">
                {language === "en"
                  ? "Create landing pages for high-value keywords and property types with optimized content"
                  : "إنشاء صفحات هبوط للكلمات الرئيسية ذات القيمة العالية وأنواع العقارات مع محتوى محسّن"}
              </p>
            </div>
          </div>


        </div>
      </Card>
    </div>
  );
}
