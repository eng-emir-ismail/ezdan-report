import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import PlatformCard from "@/components/PlatformCard";
import { socialMediaData } from "@/data/socialMediaData";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Music2,
  Youtube,
} from "lucide-react";

interface SocialMediaSectionProps {
  language: "en" | "ar";
  data: typeof socialMediaData;
}

export default function SocialMediaSection({
  language,
  data,
}: SocialMediaSectionProps) {
  const platforms = [
    { key: "facebook", data: data.facebook, icon: Facebook, color: "text-blue-600" },
    { key: "instagram", data: data.instagram, icon: Instagram, color: "text-pink-600" },
    { key: "linkedin", data: data.linkedin, icon: Linkedin, color: "text-blue-700" },
    { key: "twitter", data: data.twitter, icon: Twitter, color: "text-gray-900" },
    { key: "tiktok", data: data.tiktok, icon: Music2, color: "text-gray-900" },
    { key: "youtube", data: data.youtube, icon: Youtube, color: "text-red-600" },
  ];

  return (
    <div className="space-y-8">
      <Tabs defaultValue="facebook" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            return (
              <TabsTrigger key={platform.key} value={platform.key} className="gap-2">
                <Icon className={`w-4 h-4 ${platform.color}`} />
                <span className="hidden sm:inline">{platform.data.name}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {platforms.map((platform) => (
          <TabsContent key={platform.key} value={platform.key}>
            <PlatformCard
              platform={platform.data}
              language={language}
              platformKey={platform.key}
            />
          </TabsContent>
        ))}
      </Tabs>

      {/* Comparison Chart */}
      <Card className="p-8">
        <h3 className="text-2xl font-bold mb-6">
          {language === "en"
            ? "Platform Comparison"
            : "مقارنة المنصات"}
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-4">
                  {language === "en" ? "Platform" : "المنصة"}
                </th>
                <th className="text-right py-2 px-4">
                  {language === "en" ? "Followers" : "المتابعون"}
                </th>
                <th className="text-right py-2 px-4">
                  {language === "en" ? "Posts" : "المنشورات"}
                </th>
                <th className="text-right py-2 px-4">
                  {language === "en" ? "Engagement" : "التفاعل"}
                </th>
                <th className="text-right py-2 px-4">
                  {language === "en" ? "Growth %" : "النمو %"}
                </th>
              </tr>
            </thead>
            <tbody>
              {platforms.map((platform) => {
                const Icon = platform.icon;
                return (
                  <tr key={platform.key} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-semibold flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${platform.color}`} />
                      {platform.data.name}
                    </td>
                    <td className="text-right py-3 px-4">
                      {platform.data.followers || (platform.data as any).subscribers
                        ? (((platform.data.followers || (platform.data as any).subscribers) / 1000).toFixed(1)) + "K"
                        : "N/A"}
                    </td>
                    <td className="text-right py-3 px-4">
                      {platform.data.posts || "N/A"}
                    </td>
                    <td className="text-right py-3 px-4">
                      {platform.data.engagement
                        ? (platform.data.engagement / 1000).toFixed(1) + "K"
                        : "N/A"}
                    </td>
                    <td className="text-right py-3 px-4">
                      {(platform.data as any).followerGrowthPercent
                        ? ((platform.data as any).followerGrowthPercent * 100).toFixed(2) + "%"
                        : "N/A"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
