import type { Metadata } from "next";
import { SocialIcon } from "@/components/brand/SocialIcon";
import { PageHero } from "@/components/ui/PageHero";
import { btn, container } from "@/components/ui/styles";
import { VideoGrid } from "@/components/video/VideoCard";
import { getHref } from "@/lib/city/links";
import { getCity, getLocale, getT } from "@/lib/city/server";
import { latestVideos } from "@/lib/data/videos";
import { subscribeUrl } from "@/lib/nav";
import { pageAlternates } from "@/lib/seo/alternates";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("videos.title"), description: t("videos.metaDescription"), alternates: await pageAlternates("/videos") };
}

/** The channel's latest uploads (its public feed has the newest 15). */
export default async function VideosPage() {
  const [city, locale, t, href] = await Promise.all([getCity(), getLocale(), getT(), getHref()]);
  const videos = await latestVideos(15);
  const subscribe = subscribeUrl(city.social.youtube);
  return (
    <>
      <PageHero crumbs={[{ name: t("nav.home"), href: href("/") }, { name: t("videos.title") }]} emoji="🎬" title={t("videos.title")} lead={t("videos.lead")}>
        <div className="flex flex-wrap gap-3">
          {subscribe && (
            <a href={subscribe} target="_blank" rel="noopener" className={`${btn.primary} px-6 py-3 text-lg`}>
              <SocialIcon network="youtube" className="h-6 w-6" /> {t("videos.subscribe")}
            </a>
          )}
          {city.social.tiktok && (
            <a href={city.social.tiktok} target="_blank" rel="noopener" className={`${btn.ghost} px-6 py-3 text-lg`}>
              <SocialIcon network="tiktok" className="h-5 w-5" /> {t("videos.tiktok")}
            </a>
          )}
        </div>
      </PageHero>
      <div className={`${container} py-14`}>
        {videos.length ? <VideoGrid videos={videos} locale={locale} watchLabel={t("videos.watchOnYoutube")} dates={false} /> : <p className="text-lg">{t("videos.empty")}</p>}
        {city.social.youtube && (
          <div className="mt-10 flex justify-center">
            <a href={city.social.youtube} target="_blank" rel="noopener" className={`${btn.primary} px-6 py-3 text-lg`}>
              <SocialIcon network="youtube" className="h-6 w-6 shrink-0" />
              {/* On phones the text takes two lines, broken where the translation says. */}
              <span className="whitespace-pre-line sm:whitespace-normal">{t("videos.more")}</span>
            </a>
          </div>
        )}
      </div>
    </>
  );
}
