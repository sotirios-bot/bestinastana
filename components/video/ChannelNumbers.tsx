import type { ChannelStats } from "@/lib/data/videos";
import type { Translator } from "@/lib/i18n/messages";
import { compactCount } from "@/lib/ui/numbers";

/**
 * The channel's real numbers from YouTube as big figures. Nothing when YouTube
 * can't be reached; subscribers are left out when the channel hides them.
 * `videos`: also show how many videos it has.
 */
export function ChannelNumbers({ stats, t, videos = true }: { stats: ChannelStats | null; t: Translator; videos?: boolean }) {
  if (!stats) return null;
  const items: { key: string; label: string; value: number }[] = [
    ...(stats.subscribers !== null ? [{ key: "subscribers", label: t("videos.statSubscribers"), value: stats.subscribers }] : []),
    { key: "views", label: t("videos.statViews"), value: stats.views },
    ...(videos ? [{ key: "videos", label: t("videos.statVideos"), value: stats.videos }] : []),
  ];
  return (
    <dl className="flex flex-wrap gap-3">
      {items.map((i) => (
        <div key={i.key} className="flex min-w-28 flex-col-reverse rounded-2xl bg-white/80 px-5 py-3 shadow-sm">
          <dt className="text-sm font-bold text-navy-300">{i.label}</dt>
          <dd className="text-3xl font-extrabold tabular-nums">{compactCount(i.value, t.locale)}</dd>
        </div>
      ))}
    </dl>
  );
}
