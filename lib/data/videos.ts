import "server-only";
import { cacheLife, unstable_cache } from "next/cache";
import { CITY } from "@/config/cities";

/**
 * The channel's newest uploads, Shorts and normal videos, from the YouTube Data
 * API (YOUTUBE_API_KEY). Without the key, or when the API fails, they come from
 * YouTube's public channel feed. When both fail, the site goes on showing the
 * last good list.
 */
export interface VideoCard {
  youtubeId: string;
  title: string;
  /** ISO date. */
  publishedAt: string;
  /** Its page on YouTube: /shorts/<id> for a Short, /watch?v=<id> for a normal video. */
  url: string;
}

/** The most a page shows. The public feed has no more than 15 either. */
const MAX_VIDEOS = 15;
const API = "https://www.googleapis.com/youtube/v3/";
const FEED = "https://www.youtube.com/feeds/videos.xml?channel_id=";

interface ApiChannel {
  contentDetails?: { relatedPlaylists?: { uploads?: string } };
}
interface ApiUpload {
  contentDetails?: { videoId?: string; videoPublishedAt?: string };
  status?: { privacyStatus?: string };
}
interface ApiVideo {
  id: string;
  snippet?: { title?: string; liveBroadcastContent?: string };
  contentDetails?: { duration?: string };
  player?: { embedWidth?: string; embedHeight?: string };
}
interface ApiAnswer<T> {
  items?: T[];
  error?: { details?: { reason?: string }[]; errors?: { reason?: string }[] };
}

/** One call. The key travels in a header, so it never shows up in an address. */
async function callApi<T>(path: string, params: Record<string, string>, key: string, signal: AbortSignal): Promise<T[]> {
  const res = await fetch(`${API}${path}?${new URLSearchParams(params)}`, { headers: { "X-Goog-Api-Key": key }, signal });
  const answer = (await res.json().catch(() => ({}))) as ApiAnswer<T>;
  if (!res.ok) {
    // For the log, e.g. API_KEY_INVALID, SERVICE_DISABLED or quotaExceeded.
    const reason = answer.error?.details?.find((d) => d.reason)?.reason ?? answer.error?.errors?.[0]?.reason ?? "";
    throw new Error(`YouTube API ${path} ${res.status} ${reason}`.trim());
  }
  return answer.items ?? [];
}

/** YouTube's own rule for a Short: upright or square, no longer than 3 minutes. */
function isShort(v: ApiVideo): boolean {
  const time = /^PT(?:(\d+)M)?(?:(\d+)S)?$/.exec(v.contentDetails?.duration ?? "");
  return !!time && Number(time[1] ?? 0) * 60 + Number(time[2] ?? 0) <= 180 && Number(v.player?.embedHeight) >= Number(v.player?.embedWidth);
}

/** Three calls cost 3 of the 10,000 units the API gives a day. */
async function fetchApi(channelId: string, key: string): Promise<VideoCard[]> {
  const signal = AbortSignal.timeout(8000);
  const [channel] = await callApi<ApiChannel>("channels", { part: "contentDetails", id: channelId }, key, signal);
  const playlistId = channel?.contentDetails?.relatedPlaylists?.uploads;
  if (!playlistId) throw new Error("YouTube API: channel not found");
  const uploads = await callApi<ApiUpload>("playlistItems", { part: "contentDetails,status", playlistId, maxResults: "50" }, key, signal);
  // Public videos only: never one the channel keeps private or unlisted.
  const published = new Map(uploads.flatMap(({ contentDetails: c, status }) => (status?.privacyStatus === "public" && c?.videoId && c.videoPublishedAt ? [[c.videoId, c.videoPublishedAt] as const] : [])));
  // With a size limit, the API also gives the size of the player: it tells an upright video from a wide one.
  const details = published.size ? await callApi<ApiVideo>("videos", { part: "snippet,contentDetails,player", id: [...published.keys()].join(","), maxWidth: "720", maxHeight: "720" }, key, signal) : [];
  const videos = details
    .flatMap((v) => {
      const title = v.snippet?.title?.trim();
      const publishedAt = published.get(v.id);
      // A premiere that hasn't started can't be played yet.
      if (!title || !publishedAt || v.snippet?.liveBroadcastContent === "upcoming") return [];
      return [{ youtubeId: v.id, title, publishedAt, url: `https://www.youtube.com/${isShort(v) ? "shorts/" : "watch?v="}${v.id}` }];
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, MAX_VIDEOS);
  if (!videos.length) throw new Error("YouTube API: no videos");
  return videos;
}

const decode = (s: string) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, "&");

/** Reads the Atom feed: <entry><yt:videoId>…</yt:videoId><title>…</title><link href="…"/><published>…</published></entry>. */
export function parseChannelFeed(xml: string): VideoCard[] {
  const out: VideoCard[] = [];
  for (const [, entry] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const youtubeId = /<yt:videoId>\s*([\w-]{6,20})\s*<\/yt:videoId>/.exec(entry)?.[1];
    const title = /<title>([\s\S]*?)<\/title>/.exec(entry)?.[1]?.trim();
    const publishedAt = /<published>\s*([^<]+?)\s*<\/published>/.exec(entry)?.[1] ?? "";
    const url = /<link\b[^>]*\bhref="(https:\/\/www\.youtube\.com\/(?:shorts\/|watch\?v=)[\w-]+)"/.exec(entry)?.[1];
    if (youtubeId && title) out.push({ youtubeId, title: decode(title), publishedAt, url: url ?? `https://www.youtube.com/watch?v=${youtubeId}` });
  }
  return out;
}

async function fetchFeed(channelId: string): Promise<VideoCard[]> {
  const res = await fetch(FEED + encodeURIComponent(channelId), { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`YouTube feed ${res.status}`);
  const videos = parseChannelFeed(await res.text());
  if (!videos.length) throw new Error("YouTube feed: no videos");
  return videos;
}

/** Throws when neither the API nor the feed answers. */
async function readYouTube(channelId: string): Promise<VideoCard[]> {
  const key = process.env.YOUTUBE_API_KEY?.trim();
  if (key) {
    try {
      return await fetchApi(channelId, key);
    } catch (e) {
      // A badly pasted key can be part of the error: keep it out of the log.
      console.error(`${e}. Reading the public feed instead.`.replaceAll(key, "***"));
    }
  }
  return fetchFeed(channelId);
}

interface VideoList {
  /** Newest first. */
  videos: VideoCard[];
  /** When YouTube gave us this list (ISO). null: not yet. */
  readAt: string | null;
}

/**
 * One list for every page and language, read again after 10 minutes.
 * unstable_cache on purpose: when a refresh fails, it goes on with the list it
 * has. "use cache" alone can't do that, so an error emptied the pages.
 * The list outlives a deployment: rename "youtube-videos" if its shape changes.
 */
const keptList = unstable_cache(async (channelId: string): Promise<VideoList> => ({ videos: await readYouTube(channelId), readAt: new Date().toISOString() }), ["youtube-videos"], { revalidate: 600 });

/** Without videos when the channel ID isn't set or YouTube has never answered yet. */
export async function videoList(): Promise<VideoList> {
  "use cache";
  const none: VideoList = { videos: [], readAt: null };
  const id = CITY.youtubeChannelId;
  if (!id?.startsWith("UC")) {
    cacheLife("days");
    return none;
  }
  const list = await keptList(id).catch(() => none);
  // How often the pages with videos are made again. No list at all is tried again sooner.
  cacheLife(list.videos.length ? { stale: 300, revalidate: 900, expire: 7200 } : { stale: 60, revalidate: 300, expire: 600 });
  return list;
}

export async function latestVideos(limit = 6): Promise<VideoCard[]> {
  return (await videoList()).videos.slice(0, limit);
}
