import { Card } from "@/components/ui/card";
import StatCard from "@/components/StatCard";
import { socialMediaData } from "@/data/socialMediaData";

interface OverviewSectionProps {
  language: "en" | "ar";
  data: typeof socialMediaData;
}

export default function OverviewSection({
  language,
  data,
}: OverviewSectionProps) {
  const platforms = [
    { key: "facebook", data: data.facebook },
    { key: "instagram", data: data.instagram },
    { key: "linkedin", data: data.linkedin },
    { key: "twitter", data: data.twitter },
    { key: "tiktok", data: data.tiktok },
    { key: "youtube", data: data.youtube },
  ];

  const labels = {
    followers: { en: "Followers", ar: "المتابعون" },
    engagement: { en: "Total Engagement", ar: "إجمالي التفاعل" },
    posts: { en: "Posts", ar: "المنشورات" },
    reach: { en: "Reach", ar: "الوصول" },
    impressions: { en: "Impressions", ar: "الانطباعات" },
  };

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ${language === "ar" ? "text-right" : ""}`}>
        {platforms.map((platform) => (
          <Card key={platform.key} className="p-6 hover:shadow-lg transition-shadow">
            <div className={`flex items-center justify-between mb-4 ${language === "ar" ? "flex-row-reverse" : ""}`}>
              <h3 className="text-lg font-bold">{platform.data.name}</h3>
              <div className="text-2xl">
                {platform.key === "facebook" && "f"}
                {platform.key === "instagram" && "📷"}
                {platform.key === "linkedin" && "in"}
                {platform.key === "twitter" && "𝕏"}
                {platform.key === "tiktok" && "♪"}
                {platform.key === "youtube" && "▶"}
              </div>
            </div>

            <div className="space-y-2">
              {(platform.data.followers || (platform.data as any).subscribers) && (
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    {platform.key === "youtube" ? (language === "en" ? "Subscribers" : "المشتركون") : labels.followers[language]}
                  </span>
                  <span className="font-bold">
                    {(((platform.data.followers || (platform.data as any).subscribers) / 1000).toFixed(1))}K
                  </span>
                </div>
              )}
              {platform.data.posts && (
                <div className="flex justify-between">
                  <span className="text-gray-600">{labels.posts[language]}</span>
                  <span className="font-bold">{platform.data.posts}</span>
                </div>
              )}
              {platform.data.engagement && (
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    {labels.engagement[language]}
                  </span>
                  <span className="font-bold">
                    {(platform.data.engagement / 1000).toFixed(1)}K
                  </span>
                </div>
              )}
            </div>

            <p className="text-sm text-gray-600 mt-4 line-clamp-3">
              {platform.data.insights[language]}
            </p>
          </Card>
        ))}
      </div>

      {/* Key Metrics */}
      <Card className="p-8">
        <h3 className="text-2xl font-bold mb-6">
          {language === "en" ? "Key Performance Indicators" : "مؤشرات الأداء الرئيسية"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label={language === "en" ? "Total Followers" : "إجمالي المتابعين"}
            value="355.6K"
            change="+2.1%"
            positive={true}
          />
          <StatCard
            label={language === "en" ? "Total Engagement" : "إجمالي التفاعل"}
            value="24.6K"
            change="-45.2%"
            positive={false}
          />
          <StatCard
            label={language === "en" ? "Total Posts" : "إجمالي المنشورات"}
            value="213"
            change="-28.4%"
            positive={false}
          />
          <StatCard
            label={language === "en" ? "Avg. Engagement Rate" : "متوسط معدل التفاعل"}
            value="7.2%"
            change="-15.3%"
            positive={false}
          />
        </div>
      </Card>

      {/* Insights */}
      <Card className="p-8 bg-blue-50 border-blue-200">
        <h3 className="text-2xl font-bold mb-4 text-blue-900">
          {language === "en" ? "Key Insights" : "الرؤى الرئيسية"}
        </h3>
        <ul className="space-y-3 text-blue-800">
          <li className="flex gap-3">
            <span className="text-xl">•</span>
            <span>
              {language === "en"
                ? "Facebook and TikTok show declining engagement despite follower growth"
                : "تظهر Facebook و TikTok انخفاضاً في التفاعل رغم نمو المتابعين"}
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-xl">•</span>
            <span>
              {language === "en"
                ? "Instagram impressions surged 571.93%, indicating improved content visibility"
                : "ارتفعت انطباعات Instagram بنسبة 571.93%، مما يشير إلى تحسن ظهور المحتوى"}
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-xl">•</span>
            <span>
              {language === "en"
                ? "LinkedIn has zero activity - immediate action needed to resume posting"
                : "LinkedIn لديه نشاط صفري - يلزم اتخاذ إجراء فوري لاستئناف النشر"}
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-xl">•</span>
            <span>
              {language === "en"
                ? "YouTube channel has minimal activity with only 1,240 total subscribers and needs immediate content revival"
                : "قناة YouTube لديها نشاط ضئيل جداً مع 1,240 مشترك إجمالي وتحتاج إلى إحياء فوري للمحتوى"}
            </span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
