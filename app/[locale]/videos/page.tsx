import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { SocialIcon } from "@/components/brand/SocialIcon";
import { PageHero } from "@/components/ui/PageHero";
import { btn, container } from "@/components/ui/styles";
import { ChannelNumbers } from "@/components/video/ChannelNumbers";
import { VideoGrid, VideoRow } from "@/components/video/VideoCard";
import { getHref } from "@/lib/city/links";
import { getCity, getLocale, getT } from "@/lib/city/server";
import { channelPlaylists, channelStats, latestVideos, playlistUrl } from "@/lib/data/videos";
import { subscribeUrl } from "@/lib/nav";
import { pageAlternates } from "@/lib/seo/alternates";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("videos.title"), description: t("videos.metaDescription"), alternates: await pageAlternates("/videos") };
}

/** The channel's numbers, its 15 latest uploads, then a row for each playlist that holds Shorts. */
export default async function VideosPage() {
  const [city, locale, t, href] = await Promise.all([getCity(), getLocale(), getT(), getHref()]);
  const [videos, stats, playlists] = await Promise.all([latestVideos(15), channelStats(), channelPlaylists(15)]);
  const subscribe = subscribeUrl(city.social.youtube);
  return (
    <>
      <PageHero crumbs={[{ name: t("nav.home"), href: href("/") }, { name: t("videos.title") }]} emoji="🎬" title={t("videos.title")} lead={t("videos.lead")}>
        {stats && (
          <div className="mb-6">
            <ChannelNumbers stats={stats} t={t} />
          </div>
        )}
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
        {playlists.length > 0 && (
          <div className="mt-16">
            <p className="text-sm font-extrabold uppercase tracking-widest text-coral-700">{t("videos.topicsTitle")}</p>
            {playlists.map((p) => (
              <section key={p.id} aria-labelledby={`playlist-${p.id}`} className="mt-6">
                <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                  <h2 id={`playlist-${p.id}`} className="text-2xl sm:text-3xl">{p.title}</h2>
                  <a href={playlistUrl(p.id)} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center gap-1 font-bold underline underline-offset-4 hover:no-underline">
                    {t("videos.playlistLink")} <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <VideoRow videos={p.videos} watchLabel={t("videos.watchOnYoutube")} />
              </section>
            ))}
          </div>
        )}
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
