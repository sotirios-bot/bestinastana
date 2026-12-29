import Image from "next/image";
import { Play } from "lucide-react";
import type { VideoCard } from "@/lib/data/videos";

/** One video: its thumbnail and title, opening on YouTube. `date`: when it was posted, already written out. */
function VideoTile({ v, watchLabel, sizes, date }: { v: VideoCard; watchLabel: string; sizes: string; date?: string | null }) {
  return (
    <a href={v.url} target="_blank" rel="noopener" aria-label={`${watchLabel}: ${v.title}`} className="group block">
      <div className="relative aspect-video overflow-hidden rounded-[var(--radius-card)] bg-navy shadow-[var(--shadow-soft)] transition group-hover:-translate-y-0.5 group-hover:shadow-[var(--shadow-lift)]">
        <Image src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" fill sizes={sizes} className="object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-coral shadow-[var(--shadow-soft)] transition group-hover:scale-110">
          <Play className="h-5 w-5 translate-x-0.5 fill-navy" aria-hidden="true" />
        </span>
      </div>
      <h3 className="mt-3 line-clamp-2 text-lg leading-snug group-hover:underline">{v.title}</h3>
      {date && <time dateTime={v.publishedAt} className="mt-1 block text-sm text-navy-300">{date}</time>}
    </a>
  );
}

/** Video thumbnails that open on YouTube, where a view or a subscribe helps the channel most. `dates`: show when each was posted (the Videos page leaves them out). */
export function VideoGrid({ videos, locale, watchLabel, dates = true }: { videos: VideoCard[]; locale: string; watchLabel: string; dates?: boolean }) {
  const fmt = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((v) => (
        <li key={v.youtubeId}>
          <VideoTile v={v} watchLabel={watchLabel} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" date={dates && v.publishedAt ? fmt.format(new Date(v.publishedAt)) : null} />
        </li>
      ))}
    </ul>
  );
}

/** One playlist as a row that scrolls sideways (swipe on a phone). */
export function VideoRow({ videos, watchLabel }: { videos: VideoCard[]; watchLabel: string }) {
  return (
    <ul className="mt-4 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-1">
      {videos.map((v) => (
        <li key={v.youtubeId} className="w-64 shrink-0 snap-start sm:w-72">
          <VideoTile v={v} watchLabel={watchLabel} sizes="288px" />
        </li>
      ))}
    </ul>
  );
}
