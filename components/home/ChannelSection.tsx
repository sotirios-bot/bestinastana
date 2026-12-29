import { SocialIcon } from "@/components/brand/SocialIcon";
import { Section } from "@/components/ui/Section";
import { btn } from "@/components/ui/styles";
import { VideoGrid } from "@/components/video/VideoCard";
import type { ChannelStats, VideoCard } from "@/lib/data/videos";
import type { Translator } from "@/lib/i18n/messages";
import { compactCount } from "@/lib/ui/numbers";

/**
 * Homepage: the YouTube channel. The videos come straight from YouTube
 * (lib/data/videos.ts), so new uploads appear without any work. `stats`: the
 * channel's real numbers, for the line next to the Subscribe button.
 */
export function ChannelSection({ t, videos, locale, subscribe, tiktok, stats, more }: {
  t: Translator;
  videos: VideoCard[];
  locale: string;
  subscribe: string | null;
  tiktok: string | null;
  stats: ChannelStats | null;
  more: { href: string; label: string };
}) {
  // Subscribers, or the views when the channel hides that count. Nothing when YouTube can't be reached.
  const join = stats ? (stats.subscribers !== null ? t("videos.joinSubscribers", { n: compactCount(stats.subscribers, t.locale) }) : t("videos.viewsOnYoutube", { n: compactCount(stats.views, t.locale) })) : null;
  return (
    <Section id="videos" tone="navy" emoji="🎬" eyebrow={t("home.channelEyebrow")} title={t("home.channelTitle")} lead={t("home.channelLead")} more={videos.length ? more : undefined}>
      {videos.length > 0 ? (
        <VideoGrid videos={videos} locale={locale} watchLabel={t("videos.watchOnYoutube")} />
      ) : (
        <p className="rounded-[var(--radius-card)] bg-white/10 p-6 text-lg">{t("home.channelEmpty")}</p>
      )}
      <div className="mt-10 flex flex-wrap items-center gap-3">
        {subscribe && (
          <a href={subscribe} target="_blank" rel="noopener" className={`${btn.coral} px-6 py-3 text-lg`}>
            <SocialIcon network="youtube" className="h-6 w-6" /> {t("videos.subscribe")}
          </a>
        )}
        {subscribe && join && <p className="mr-3 text-lg font-semibold text-white/80">{join}</p>}
        {tiktok && (
          <a href={tiktok} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-lg font-bold text-white transition hover:bg-white/10">
            <SocialIcon network="tiktok" className="h-5 w-5" /> {t("videos.tiktok")}
          </a>
        )}
      </div>
    </Section>
  );
}
