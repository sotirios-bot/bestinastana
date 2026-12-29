import Image from "next/image";
import { Play } from "lucide-react";
import type { VideoCard } from "@/lib/data/videos";

/** Video thumbnails that open on YouTube, where a view or a subscribe helps the channel most. */
export function VideoGrid({ videos, locale, watchLabel, dates = true }: { videos: VideoCard[]; locale: string; watchLabel: string; dates?: boolean }) {
  const fmt = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((v) => (
        <li key={v.youtubeId}>
          <a href={v.url} target="_blank" rel="noopener" aria-label={`${watchLabel}: ${v.title}`} className="group block">
            <div className="relative aspect-video overflow-hidden rounded-[var(--radius-card)] bg-navy shadow-[var(--shadow-soft)] transition group-hover:-translate-y-0.5 group-hover:shadow-[var(--shadow-lift)]">
              <Image src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-coral shadow-[var(--shadow-soft)] transition group-hover:scale-110">
                <Play className="h-5 w-5 translate-x-0.5 fill-navy" aria-hidden="true" />
              </span>
            </div>
            <h3 className="mt-3 line-clamp-2 text-lg leading-snug group-hover:underline">{v.title}</h3>
            {dates && v.publishedAt && <time dateTime={v.publishedAt} className="mt-1 block text-sm text-navy-300">{fmt.format(new Date(v.publishedAt))}</time>}
          </a>
        </li>
      ))}
    </ul>
  );
}
