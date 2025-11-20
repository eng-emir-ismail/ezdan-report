import { Card } from "@/components/ui/card";
import { AlertCircle, TrendingUp, Lightbulb } from "lucide-react";

interface ContentSuggestionsSectionProps {
  language: "en" | "ar";
}

export default function ContentSuggestionsSection({
  language,
}: ContentSuggestionsSectionProps) {
  const contentTypes = [
    {
      rank: 1,
      titleEn: "Promotional Content",
      titleAr: "المحتوى الترويجي",
      descriptionEn: "Direct promotion of properties and services with clear calls-to-action. Essential for attracting potential buyers and sellers immediately.",
      descriptionAr: "الترويج المباشر للعقارات والخدمات مع دعوات واضحة للعمل. ضروري لجذب المشترين والبائعين المحتملين بشكل فوري.",
      exampleEn: "Property showcase videos with details, prices, and booking links",
      exampleAr: "فيديوهات عرض العقارات مع التفاصيل والأسعار وروابط الحجز",
      color: "border-red-600 bg-red-50"
    },
    {
      rank: 2,
      titleEn: "Customer Testimonials & Reviews",
      titleAr: "آراء العملاء والتوصيات",
      descriptionEn: "Share positive customer experiences and success stories. Builds trust and credibility with potential clients.",
      descriptionAr: "مشاركة تجارب العملاء الإيجابية وقصص النجاح. يبني الثقة والمصداقية مع العملاء المحتملين.",
      exampleEn: "Video testimonials from satisfied clients about their buying experience",
      exampleAr: "فيديوهات شهادات من العملاء الراضين عن تجربة شرائهم",
      color: "border-blue-600 bg-blue-50"
    },
    {
      rank: 3,
      titleEn: "Educational Content",
      titleAr: "المحتوى التعليمي",
      descriptionEn: "Educate the audience about real estate market trends, investment tips, and buying/selling guidance. Establishes expertise.",
      descriptionAr: "تثقيف الجمهور حول اتجاهات سوق العقارات ونصائح الاستثمار. يثبت الخبرة والاحترافية.",
      exampleEn: "Infographics on first-time homebuying steps or market analysis reports",
      exampleAr: "رسوم بيانية توضح خطوات شراء المنزل لأول مرة أو تقارير تحليل السوق",
      color: "border-green-600 bg-green-50"
    },
    {
      rank: 4,
      titleEn: "Interactive Content",
      titleAr: "المحتوى التفاعلي",
      descriptionEn: "Engage audience through polls, quizzes, and contests. Increases reach and strengthens community connection.",
      descriptionAr: "إشراك الجمهور من خلال الاستطلاعات والمسابقات. يزيد من الوصول ويقوي الارتباط المجتمعي.",
      exampleEn: "Polls asking followers about their preferred home design or neighborhood features",
      exampleAr: "استطلاعات تسأل المتابعين عن تصميم المنزل المفضل لديهم",
      color: "border-purple-600 bg-purple-50"
    },
    {
      rank: 5,
      titleEn: "Behind-the-Scenes Content",
      titleAr: "محتوى التوثيق الداخلي",
      descriptionEn: "Show the human side of the company through office tours, team introductions, and daily operations. Builds transparency and trust.",
      descriptionAr: "إظهار الجانب الإنساني للشركة من خلال جولات المكتب وتعريف الفريق. يبني الشفافية والثقة.",
      exampleEn: "Video tours of the office, team member introductions, or property preparation process",
      exampleAr: "جولات فيديو في المكتب أو تعريف أعضاء الفريق أو عملية تحضير العقار",
      color: "border-yellow-600 bg-yellow-50"
    },
    {
      rank: 6,
      titleEn: "Introductory Content",
      titleAr: "المحتوى التعريفي",
      descriptionEn: "Introduce company mission, values, and services. Helps new audiences understand who you are and what you offer.",
      descriptionAr: "تعريف رسالة الشركة وقيمها والخدمات. يساعد الجمهور الجديد على فهم من أنتم وماذا تقدمون.",
      exampleEn: "Company story video, mission statement post, or service overview",
      exampleAr: "فيديو قصة الشركة أو منشور بيان الرسالة أو نظرة عامة على الخدمات",
      color: "border-indigo-600 bg-indigo-50"
    },
    {
      rank: 7,
      titleEn: "PR & Partnerships",
      titleAr: "محتوى العلاقات العامة والشراكات",
      descriptionEn: "Highlight corporate social responsibility, partnerships, and media appearances. Enhances brand reputation.",
      descriptionAr: "إبراز المسؤولية الاجتماعية والشراكات والظهور الإعلامي. يعزز سمعة العلامة التجارية.",
      exampleEn: "Announcements of partnerships with interior design firms or sponsorship of real estate conferences",
      exampleAr: "إعلانات الشراكات مع شركات التصميم الداخلي أو رعاية المؤتمرات العقارية",
      color: "border-cyan-600 bg-cyan-50"
    },
    {
      rank: 8,
      titleEn: "User-Generated Content",
      titleAr: "محتوى من إنشاء المستخدمين",
      descriptionEn: "Share content created by customers about their experiences. Provides authentic testimonials and reduces production costs.",
      descriptionAr: "مشاركة المحتوى الذي ينشئه العملاء عن تجاربهم. يوفر شهادات أصيلة ويقلل تكاليف الإنتاج.",
      exampleEn: "Reposting customer photos of their new homes or customer reviews on social media",
      exampleAr: "إعادة نشر صور العملاء لمنازلهم الجديدة أو تقييماتهم على وسائل التواصل",
      color: "border-orange-600 bg-orange-50"
    },
    {
      rank: 9,
      titleEn: "Seasonal & Event Content",
      titleAr: "محتوى المناسبات والأحداث",
      descriptionEn: "Celebrate holidays, national occasions, and industry events. Maintains brand presence and shows community engagement.",
      descriptionAr: "الاحتفال بالأعياد والمناسبات الوطنية وأحداث الصناعة. يحافظ على حضور العلامة التجارية.",
      exampleEn: "Holiday greetings, National Day celebrations, or real estate expo coverage",
      exampleAr: "تهاني الأعياد أو احتفالات اليوم الوطني أو تغطية معارض العقارات",
      color: "border-pink-600 bg-pink-50"
    },
    {
      rank: 10,
      titleEn: "Entertainment Content",
      titleAr: "المحتوى الترفيهي",
      descriptionEn: "Light-hearted, humorous content related to real estate. Attracts attention and breaks up serious messaging.",
      descriptionAr: "محتوى فكاهي خفيف الظل متعلق بالعقارات. يجذب الانتباه ويكسر الرسائل الجادة.",
      exampleEn: "Funny memes about house hunting or home living experiences",
      exampleAr: "ميمات طريفة عن البحث عن منزل أو تجارب العيش في المنزل",
      color: "border-lime-600 bg-lime-50"
    }
  ];

  return (
    <div className={`space-y-8 ${language === "ar" ? "text-right" : ""}`}>
      {/* Introduction Section */}
      <Card className="p-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-l-blue-600">
        <div className={`flex gap-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
          <AlertCircle className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-2xl font-bold mb-4 text-blue-900">
              {language === "en"
                ? "Content Diversity Strategy"
                : "استراتيجية تنويع المحتوى"}
            </h3>
            <p className="text-blue-800 mb-4 leading-relaxed">
              {language === "en"
                ? "Currently, Ezdan Real Estate relies heavily on promotional content across all active platforms. While promotional content is essential for direct sales, content diversification is crucial for increasing all company indicators and strengthening market presence in Qatar. A balanced content mix will enhance audience engagement, build stronger community relationships, and establish Ezdan as a trusted industry authority."
                : "حالياً، تعتمد شركة إزدان بكثافة على المحتوى الترويجي في جميع المنصات المفعلة. بينما المحتوى الترويجي ضروري للمبيعات المباشرة، فإن تنويع المحتوى أمر حتمي لزيادة جميع مؤشرات الشركة وتعزيز حضورها في السوق القطري. سيعزز المزيج المتوازن من المحتوى التفاعل مع الجمهور وبناء علاقات مجتمعية أقوى."}
            </p>
            <div className={`flex gap-2 ${language === "ar" ? "flex-row-reverse" : ""}`}>
              <TrendingUp className="w-5 h-5 text-green-600 flex-shrink-0" />
              <p className="text-blue-800 font-semibold">
                {language === "en"
                  ? "Recommended: Implement a 60/40 strategy - 60% promotional, 40% diverse content types"
                  : "الموصى به: تطبيق استراتيجية 60/40 - 60% ترويجي، 40% أنواع محتوى متنوعة"}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Content Types Ranked */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold">
          {language === "en"
            ? "Content Types Ranked by Relevance"
            : "أنواع المحتوى مرتبة حسب الملاءمة"}
        </h3>

        {contentTypes.map((type) => (
          <Card key={type.rank} className={`p-6 border-l-4 ${type.color}`}>
            <div className={`flex gap-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
              <div className="flex-shrink-0 w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-lg border-2 border-current">
                {type.rank}
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold mb-2">
                  {language === "en" ? type.titleEn : type.titleAr}
                </h4>
                <p className="mb-3 leading-relaxed">
                  {language === "en" ? type.descriptionEn : type.descriptionAr}
                </p>
                <div className={`flex gap-2 items-start ${language === "ar" ? "flex-row-reverse" : ""}`}>
                  <Lightbulb className="w-4 h-4 flex-shrink-0 mt-1" />
                  <p className="text-sm italic">
                    {language === "en" ? type.exampleEn : type.exampleAr}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Implementation Guide */}
      <Card className="p-8 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-l-green-600">
        <h3 className="text-2xl font-bold mb-6 text-green-900">
          {language === "en"
            ? "Implementation Recommendations"
            : "توصيات التطبيق"}
        </h3>

        <div className="space-y-4">
          <div className={`flex gap-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
            <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <h4 className="font-bold text-green-900 mb-1">
                {language === "en"
                  ? "Weekly Content Calendar"
                  : "تقويم محتوى أسبوعي"}
              </h4>
              <p className="text-green-800">
                {language === "en"
                  ? "Plan a balanced mix of promotional, educational, and interactive content across all platforms"
                  : "خطط لمزيج متوازن من المحتوى الترويجي والتعليمي والتفاعلي عبر جميع المنصات"}
              </p>
            </div>
          </div>

          <div className={`flex gap-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
            <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <h4 className="font-bold text-green-900 mb-1">
                {language === "en"
                  ? "Customer Engagement Program"
                  : "برنامج تفاعل العملاء"}
              </h4>
              <p className="text-green-800">
                {language === "en"
                  ? "Encourage customers to share their experiences and create user-generated content"
                  : "شجع العملاء على مشاركة تجاربهم وإنشاء محتوى من إنشاء المستخدمين"}
              </p>
            </div>
          </div>

          <div className={`flex gap-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
            <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
              3
            </div>
            <div>
              <h4 className="font-bold text-green-900 mb-1">
                {language === "en"
                  ? "Platform-Specific Strategy"
                  : "استراتيجية خاصة بكل منصة"}
              </h4>
              <p className="text-green-800">
                {language === "en"
                  ? "Tailor content types to each platform's strengths (e.g., video for TikTok/YouTube, articles for LinkedIn)"
                  : "اجعل أنواع المحتوى مناسبة لنقاط قوة كل منصة (مثل الفيديو على TikTok/YouTube، المقالات على LinkedIn)"}
              </p>
            </div>
          </div>

          <div className={`flex gap-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
            <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
              4
            </div>
            <div>
              <h4 className="font-bold text-green-900 mb-1">
                {language === "en"
                  ? "Performance Tracking"
                  : "تتبع الأداء"}
              </h4>
              <p className="text-green-800">
                {language === "en"
                  ? "Monitor engagement metrics for each content type to optimize future strategies"
                  : "راقب مقاييس التفاعل لكل نوع محتوى لتحسين الاستراتيجيات المستقبلية"}
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
