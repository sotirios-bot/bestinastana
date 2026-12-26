import "server-only";
import { cacheLife } from "next/cache";
import { CITY } from "@/config/cities";

/**
 * The channel's latest Shorts, from YouTube's public feeds (no key, no
 * database). Only Shorts: long videos never show on the site. The site reads
 * them at most once an hour, so a new Short shows up on its own within the hour.
 */
export interface VideoCard {
  youtubeId: string;
  title: string;
  /** ISO date. */
  publishedAt: string;
}

const FEED = "https://www.youtube.com/feeds/videos.xml";

/**
 * YouTube keeps a channel's Shorts in a list of their own: the channel id with
 * "UUSH" for "UC". That list is not documented, so the feed of all the
 * channel's videos is the backup.
 */
export const feedUrls = (channelId: string) => [`${FEED}?playlist_id=${encodeURIComponent(channelId.replace(/^UC/, "UUSH"))}`, `${FEED}?channel_id=${encodeURIComponent(channelId)}`];

const decode = (s: string) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, "&");

/** Reads the Atom feed and keeps the Shorts: a Short's link is /shorts/<id>, a long video's is /watch?v=<id>. */
export function parseShorts(xml: string): VideoCard[] {
  const out: VideoCard[] = [];
  for (const [, entry] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const youtubeId = /<link\b[^>]*\bhref="https:\/\/www\.youtube\.com\/shorts\/([\w-]{6,20})"/.exec(entry)?.[1];
    const title = /<title>([\s\S]*?)<\/title>/.exec(entry)?.[1]?.trim();
    const publishedAt = /<published>\s*([^<]+?)\s*<\/published>/.exec(entry)?.[1] ?? "";
    if (youtubeId && title) out.push({ youtubeId, title: decode(title), publishedAt });
  }
  return out;
}

async function fetchShorts(channelId: string): Promise<VideoCard[]> {
  for (const url of feedUrls(channelId)) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
      const shorts = res.ok ? parseShorts(await res.text()) : [];
      if (shorts.length) return shorts;
    } catch {
      // No answer: try the next feed.
    }
  }
  throw new Error("YouTube feeds: no Shorts");
}

/** Shorts only, newest first. Empty when the channel id isn't set or YouTube can't be reached (then retried within 5 minutes). */
export async function latestVideos(limit = 6): Promise<VideoCard[]> {
  "use cache";
  const id = CITY.youtubeChannelId;
  if (!id?.startsWith("UC")) {
    cacheLife("days");
    return [];
  }
  try {
    const videos = await fetchShorts(id);
    cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });
    return videos.slice(0, limit);
  } catch {
    // Tried again after 5 minutes. Short enough to recover fast, long enough to
    // keep the pages static, so a slow YouTube never breaks a build.
    cacheLife({ stale: 60, revalidate: 300, expire: 600 });
    return [];
  }
}
