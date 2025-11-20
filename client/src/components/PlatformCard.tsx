import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Clock } from "lucide-react";

interface PlatformCardProps {
  platform: any;
  language: "en" | "ar";
  platformKey: string;
}

export default function PlatformCard({
  platform,
  language,
  platformKey,
}: PlatformCardProps) {
  const getMetricChange = (change: number | undefined) => {
    if (!change) return null;
    return change > 0 ? (
      <TrendingUp className="w-4 h-4 text-green-600" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-600" />
    );
  };

  const getMetricChangeColor = (change: number | undefined) => {
    if (!change) return "text-gray-600";
    return change > 0 ? "text-green-600" : "text-red-600";
  };

  return (
    <div className="space-y-6 mt-6">
      {/* Key Metrics */}
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ${language === "ar" ? "text-right" : ""}`}>
        {platform.followers && (
          <Card className="p-4">
            <p className="text-gray-600 text-sm mb-2">
              {language === "en" ? "Followers" : "المتابعون"}
            </p>
            <p className="text-2xl font-bold">
              {(platform.followers / 1000).toFixed(1)}K
            </p>
            {platform.followerGrowth && (
              <div className="flex items-center gap-1 mt-2">
                {getMetricChange(platform.followerGrowth)}
                <span className="text-sm font-semibold">
                  +{platform.followerGrowth}
                </span>
              </div>
            )}
          </Card>
        )}

        {platform.posts && (
          <Card className="p-4">
            <p className="text-gray-600 text-sm mb-2">
              {language === "en" ? "Posts" : "المنشورات"}
            </p>
            <p className="text-2xl font-bold">{platform.posts}</p>
            {platform.postsChange && (
              <div className="flex items-center gap-1 mt-2">
                {getMetricChange(platform.postsChange)}
                <span
                  className={`text-sm font-semibold ${getMetricChangeColor(
                    platform.postsChange
                  )}`}
                >
                  {platform.postsChange > 0 ? "+" : ""}
                  {platform.postsChange.toFixed(1)}%
                </span>
              </div>
            )}
          </Card>
        )}

        {platform.engagement && (
          <Card className="p-4">
            <p className="text-gray-600 text-sm mb-2">
              {language === "en" ? "Total Engagement" : "إجمالي التفاعل"}
            </p>
            <p className="text-2xl font-bold">
              {(platform.engagement / 1000).toFixed(1)}K
            </p>
            {platform.engagementChange && (
              <div className="flex items-center gap-1 mt-2">
                {getMetricChange(platform.engagementChange)}
                <span
                  className={`text-sm font-semibold ${getMetricChangeColor(
                    platform.engagementChange
                  )}`}
                >
                  {platform.engagementChange > 0 ? "+" : ""}
                  {platform.engagementChange.toFixed(1)}%
                </span>
              </div>
            )}
          </Card>
        )}

        {platform.reach && (
          <Card className="p-4">
            <p className="text-gray-600 text-sm mb-2">
              {language === "en" ? "Reach" : "الوصول"}
            </p>
            <p className="text-2xl font-bold">
              {(platform.reach / 1000).toFixed(1)}K
            </p>
            {platform.reachChange && (
              <div className="flex items-center gap-1 mt-2">
                {getMetricChange(platform.reachChange)}
                <span
                  className={`text-sm font-semibold ${getMetricChangeColor(
                    platform.reachChange
                  )}`}
                >
                  {platform.reachChange > 0 ? "+" : ""}
                  {platform.reachChange.toFixed(1)}%
                </span>
              </div>
            )}
          </Card>
        )}
      </div>

      {/* Best Time to Post */}
      {platform.bestTimeToPost && (
        <Card className="p-6 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-4">
            <Clock className="w-6 h-6 text-blue-600 mt-1" />
            <div>
              <h4 className="font-bold text-blue-900 mb-2">
                {language === "en"
                  ? "Best Time to Post"
                  : "أفضل وقت للنشر"}
              </h4>
              <p className="text-blue-800">
                {language === "en" ? "Day:" : "اليوم:"}
                <span className="font-semibold ml-2">
                  {platform.bestTimeToPost.day}
                </span>
              </p>
              <p className="text-blue-800">
                {language === "en" ? "Time:" : "الوقت:"}
                <span className="font-semibold ml-2">
                  {platform.bestTimeToPost.hour}
                </span>
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Platform Insights */}
      <Card className="p-6 bg-green-50 border-green-200">
        <h4 className="font-bold text-green-900 mb-3">
          {language === "en" ? "Platform Insights" : "رؤى المنصة"}
        </h4>
        <p className="text-green-800 leading-relaxed">
          {platform.insights[language]}
        </p>
      </Card>

      {/* Additional Metrics */}
      {(platform.videoViews ||
        platform.views ||
        platform.subscribers ||
        platform.comments ||
        platform.likes ||
        platform.shares) && (
        <Card className="p-6">
          <h4 className="font-bold mb-4">
            {language === "en" ? "Additional Metrics" : "مؤشرات إضافية"}
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {platform.videoViews && (
              <div>
                <p className="text-gray-600 text-sm">
                  {language === "en" ? "Video Views" : "مشاهدات الفيديو"}
                </p>
                <p className="text-xl font-bold">
                  {(platform.videoViews / 1000000).toFixed(1)}M
                </p>
              </div>
            )}
            {platform.views && (
              <div>
                <p className="text-gray-600 text-sm">
                  {language === "en" ? "Views" : "المشاهدات"}
                </p>
                <p className="text-xl font-bold">
                  {(platform.views / 1000000).toFixed(2)}M
                </p>
              </div>
            )}
            {platform.subscribers && (
              <div>
                <p className="text-gray-600 text-sm">
                  {language === "en" ? "Subscribers" : "المشتركون"}
                </p>
                <p className="text-xl font-bold">
                  {(platform.subscribers / 1000).toFixed(1)}K
                </p>
              </div>
            )}
            {platform.comments && (
              <div>
                <p className="text-gray-600 text-sm">
                  {language === "en" ? "Comments" : "التعليقات"}
                </p>
                <p className="text-xl font-bold">{platform.comments}</p>
              </div>
            )}
            {platform.likes && (
              <div>
                <p className="text-gray-600 text-sm">
                  {language === "en" ? "Likes" : "الإعجابات"}
                </p>
                <p className="text-xl font-bold">
                  {(platform.likes / 1000).toFixed(1)}K
                </p>
              </div>
            )}
            {platform.shares && (
              <div>
                <p className="text-gray-600 text-sm">
                  {language === "en" ? "Shares" : "المشاركات"}
                </p>
                <p className="text-xl font-bold">
                  {(platform.shares / 1000).toFixed(1)}K
                </p>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
