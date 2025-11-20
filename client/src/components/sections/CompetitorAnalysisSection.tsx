import { Card } from "@/components/ui/card";
import { ExternalLink, TrendingUp, AlertCircle } from "lucide-react";
import { competitors } from "@/data/socialMediaData";

interface CompetitorAnalysisSectionProps {
  language: "en" | "ar";
  competitors: typeof competitors;
}

export default function CompetitorAnalysisSection({
  language,
  competitors,
}: CompetitorAnalysisSectionProps) {
  return (
    <div className="space-y-8">
      {/* Competitor Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {competitors.map((competitor, idx) => (
          <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  {competitor.name}
                </h3>
                <a
                  href={competitor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 text-sm flex items-center gap-1 mt-1"
                >
                  {language === "en" ? "Visit Website" : "زيارة الموقع"}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <TrendingUp className="w-6 h-6 text-gray-400" />
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-green-700 mb-2">
                  {language === "en" ? "Strengths" : "نقاط القوة"}
                </h4>
                <p className="text-gray-700 text-sm">
                  {competitor.strengths[language]}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-red-700 mb-2">
                  {language === "en" ? "Weaknesses" : "نقاط الضعف"}
                </h4>
                <p className="text-gray-700 text-sm">
                  {competitor.weaknesses[language]}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Competitive Positioning */}
      <Card className="p-8">
        <h3 className="text-2xl font-bold mb-6">
          {language === "en"
            ? "Competitive Positioning"
            : "التموضع التنافسي"}
        </h3>

        <div className="space-y-4">
          <div>
            <h4 className="font-bold text-gray-900 mb-3">
              {language === "en"
                ? "Ezdan's Current Position"
                : "الموضع الحالي لإزدان"}
            </h4>
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <ul className="space-y-2 text-blue-800">
                <li className="flex gap-2">
                  <span>•</span>
                  <span>
                    {language === "en"
                      ? "Strong social media presence with 355.6K followers across platforms"
                      : "وجود قوي على وسائل التواصل الاجتماعي مع 355.6 ألف متابع عبر المنصات"}
                  </span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>
                    {language === "en"
                      ? "YouTube channel showing significant subscriber growth (1,240 new subscribers)"
                      : "قناة YouTube تظهر نمواً كبيراً في المشتركين (1,240 مشترك جديد)"}
                  </span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>
                    {language === "en"
                      ? "Weak website SEO and content strategy compared to competitors"
                      : "استراتيجية SEO والمحتوى الضعيفة للموقع مقارنة بالمنافسين"}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-3">
              {language === "en"
                ? "Competitor Advantages"
                : "مزايا المنافسين"}
            </h4>
            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
              <ul className="space-y-2 text-amber-800">
                <li className="flex gap-2">
                  <span>•</span>
                  <span>
                    {language === "en"
                      ? "FG Realty: Strong SEO presence and well-structured website"
                      : "FG Realty: وجود قوي في SEO وموقع منظم جيداً"}
                  </span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>
                    {language === "en"
                      ? "Qatar Sale: Large property database and multi-category presence"
                      : "Qatar Sale: قاعدة بيانات عقارات كبيرة ووجود متعدد الفئات"}
                  </span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>
                    {language === "en"
                      ? "Qatar Living: Established brand with large community"
                      : "Qatar Living: علامة تجارية راسخة مع مجتمع كبير"}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Card>

      {/* Opportunity Analysis */}
      <Card className="p-8 bg-green-50 border-green-200">
        <h3 className="text-2xl font-bold mb-6 text-green-900">
          {language === "en"
            ? "Market Opportunities"
            : "فرص السوق"}
        </h3>

        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <h4 className="font-bold text-green-900 mb-1">
                {language === "en"
                  ? "Leverage Social Media Strength"
                  : "الاستفادة من قوة وسائل التواصل الاجتماعي"}
              </h4>
              <p className="text-green-800">
                {language === "en"
                  ? "Use the 355.6K followers to drive website traffic through integrated social-to-web campaigns"
                  : "استخدام 355.6 ألف متابع لزيادة حركة المرور إلى الموقع من خلال حملات متكاملة"}
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <h4 className="font-bold text-green-900 mb-1">
                {language === "en"
                  ? "Improve Website SEO"
                  : "تحسين SEO للموقع"}
              </h4>
              <p className="text-green-800">
                {language === "en"
                  ? "Capture search traffic for high-value keywords that competitors currently dominate"
                  : "الاستيلاء على حركة البحث للكلمات الرئيسية ذات القيمة العالية التي يهيمن عليها المنافسون حالياً"}
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
              3
            </div>
            <div>
              <h4 className="font-bold text-green-900 mb-1">
                {language === "en"
                  ? "Content Marketing Differentiation"
                  : "التمايز في تسويق المحتوى"}
              </h4>
              <p className="text-green-800">
                {language === "en"
                  ? "Create unique, valuable content that competitors lack (guides, market insights, video tours)"
                  : "إنشاء محتوى فريد وقيّم يفتقده المنافسون (أدلة، رؤى السوق، جولات فيديو)"}
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
              4
            </div>
            <div>
              <h4 className="font-bold text-green-900 mb-1">
                {language === "en"
                  ? "AI-Powered Search Optimization"
                  : "تحسين البحث المدعوم بالذكاء الاصطناعي"}
              </h4>
              <p className="text-green-800">
                {language === "en"
                  ? "Be early adopter of AEO (AI Engine Optimization) to capture AI-powered search traffic"
                  : "كن من أوائل المتبنين لـ AEO للاستيلاء على حركة البحث المدعومة بالذكاء الاصطناعي"}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Threats */}
      <Card className="p-8 bg-red-50 border-red-200">
        <div className="flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-4 text-red-900">
              {language === "en"
                ? "Competitive Threats"
                : "التهديدات التنافسية"}
            </h3>

            <ul className="space-y-3 text-red-800">
              <li className="flex gap-2">
                <span className="font-bold">•</span>
                <span>
                  {language === "en"
                    ? "Competitors have established SEO authority and backlink profiles"
                    : "للمنافسين سلطة SEO مثبتة وملفات تعريف الروابط الخلفية"}
                </span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold">•</span>
                <span>
                  {language === "en"
                    ? "Larger content libraries make it harder to rank for competitive keywords"
                    : "مكتبات محتوى أكبر تجعل من الصعب الترتيب للكلمات الرئيسية التنافسية"}
                </span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold">•</span>
                <span>
                  {language === "en"
                    ? "Qatar Living's established brand loyalty poses a significant challenge"
                    : "ولاء العلامة التجارية الراسخة لـ Qatar Living يشكل تحدياً كبيراً"}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Strategic Recommendations */}
      <Card className="p-8 bg-purple-50 border-purple-200">
        <h3 className="text-2xl font-bold mb-6 text-purple-900">
          {language === "en"
            ? "Strategic Recommendations"
            : "التوصيات الاستراتيجية"}
        </h3>

        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-bold text-purple-900 mb-2">
              {language === "en"
                ? "Short-term (1-3 months)"
                : "قصير الأجل (1-3 أشهر)"}
            </h4>
            <ul className="space-y-2 text-purple-800 text-sm">
              <li>✓ {language === "en" ? "Hire SEO specialist to audit website" : "توظيف متخصص SEO لتدقيق الموقع"}</li>
              <li>✓ {language === "en" ? "Restructure website pages for SEO" : "إعادة هيكلة صفحات الموقع لـ SEO"}</li>
              <li>✓ {language === "en" ? "Create content for top 20 keywords" : "إنشاء محتوى لأفضل 20 كلمة رئيسية"}</li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-bold text-purple-900 mb-2">
              {language === "en"
                ? "Medium-term (3-6 months)"
                : "متوسط الأجل (3-6 أشهر)"}
            </h4>
            <ul className="space-y-2 text-purple-800 text-sm">
              <li>✓ {language === "en" ? "Implement AEO optimization" : "تطبيق تحسين AEO"}</li>
              <li>✓ {language === "en" ? "Build backlink profile" : "بناء ملف تعريف الروابط الخلفية"}</li>
              <li>✓ {language === "en" ? "Launch content marketing campaign" : "إطلاق حملة تسويق محتوى"}</li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-bold text-purple-900 mb-2">
              {language === "en"
                ? "Long-term (6-12 months)"
                : "طويل الأجل (6-12 شهر)"}
            </h4>
            <ul className="space-y-2 text-purple-800 text-sm">
              <li>✓ {language === "en" ? "Establish thought leadership" : "إنشاء قيادة فكرية"}</li>
              <li>✓ {language === "en" ? "Build community engagement" : "بناء تفاعل المجتمع"}</li>
              <li>✓ {language === "en" ? "Achieve top 3 rankings for target keywords" : "تحقيق ترتيب أفضل 3 للكلمات الرئيسية المستهدفة"}</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
