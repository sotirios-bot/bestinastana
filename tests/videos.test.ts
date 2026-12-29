import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CITY } from "@/config/cities";
import { channelPlaylists, channelStats, latestVideos, parseChannelFeed, parseChannelStats, playlistTitle, playlistUrl, videoList } from "@/lib/data/videos";

const publishedAt = "2026-12-26T13:00:28+00:00";
const entry = (id: string, path: string, title: string) =>
  `<entry><yt:videoId>${id}</yt:videoId><title>${title}</title><link rel="alternate" href="https://www.youtube.com/${path}${id}"/><published>${publishedAt}</published></entry>`;
const feed = `<feed>${Array.from({ length: 15 }, (_, i) => entry(`video_${10 + i}`, i % 2 ? "watch?v=" : "shorts/", `Video ${i + 1}`)).join("")}</feed>`;

/** Uploads as the API sends them: not in order, some not public. */
const uploads = [
  { id: "short_older", at: "2026-12-24T09:57:00Z", title: "Snow & lights", time: "PT45S", size: ["405", "720"] },
  { id: "long_newest", at: "2026-12-29T04:06:59Z", title: "A long interview", time: "PT12M4S", size: ["720", "405"] },
  { id: "unlisted_01", at: "2026-12-29T05:00:00Z", title: "Only with the link", time: "PT30S", size: ["405", "720"], privacy: "unlisted" },
  { id: "private_001", at: undefined, title: "Private video", time: "PT30S", size: ["405", "720"], privacy: "private" },
  { id: "upright_4mi", at: "2026-12-20T09:00:00Z", title: "Upright, but 4 minutes", time: "PT4M", size: ["405", "720"] },
  { id: "short_3mins", at: "2026-12-19T09:00:00Z", title: "Exactly 3 minutes", time: "PT3M", size: ["720", "720"] },
  { id: "wide_40secs", at: "2026-12-18T09:00:00Z", title: "Wide, 40 seconds", time: "PT40S", size: ["720", "405"] },
  { id: "premiere_01", at: "2026-12-29T06:00:00Z", title: "Starts tomorrow", time: "P0D", size: ["720", "405"], live: "upcoming" },
  { id: "size_unknow", at: "2026-12-17T09:00:00Z", title: "No size given", time: "PT40S", size: [] },
  { id: "upright_1hr", at: "2026-12-16T09:00:00Z", title: "Upright, one hour", time: "PT1H", size: ["405", "720"] },
];

/** The channel's Shorts list, over two answers. */
const shortsId = `UUSH${CITY.youtubeChannelId!.slice(2)}`;
const shorts = [["short_older"], ["short_3mins", "short_other"]];
const inList = (id: string, title: string, at?: string) => ({ snippet: { title }, contentDetails: { videoId: id, videoPublishedAt: at } });
/** The channel's playlists as the API sends them. */
const playlists = [
  {
    id: "PL_city_life",
    title: "City Life | Shorts ✨",
    items: [
      [inList("short_3mins", "Exactly 3 minutes", "2026-12-19T09:00:00Z"), inList("long_newest", "A long interview", "2026-12-29T04:06:59Z"), inList("private_001", "Private video")],
      [inList("short_older", "Snow & lights", "2026-12-24T09:57:00Z")],
    ],
  },
  { id: "PL_interviews", title: "Street Interviews! | Full Video ✨", items: [[inList("long_newest", "A long interview", "2026-12-29T04:06:59Z")]] },
  { id: "PL_empty", title: "Nothing yet", items: [] },
];

/** Stands in for YouTube. Keeps every request, so the tests can look at them. `broken`: a playlist that fails. */
function youtube({ api = 200, feedStatus = 200, statistics = { viewCount: "51499", subscriberCount: "212", hiddenSubscriberCount: false, videoCount: "53" } as object, broken = "" } = {}) {
  const requests: { url: URL; key: string | null }[] = [];
  vi.stubGlobal("fetch", async (address: string, init?: RequestInit) => {
    const url = new URL(address);
    requests.push({ url, key: new Headers(init?.headers).get("X-Goog-Api-Key") });
    if (url.hostname === "www.youtube.com") return new Response(feedStatus === 200 ? feed : "busy", { status: feedStatus });
    if (api !== 200) return Response.json({ error: { code: api, details: [{ "@type": "ErrorInfo", reason: "SERVICE_DISABLED" }] } }, { status: api });
    if (url.pathname.endsWith("/channels")) return Response.json({ items: [url.searchParams.get("part") === "statistics" ? { statistics } : { contentDetails: { relatedPlaylists: { uploads: "UU_uploads" } } }] });
    if (url.pathname.endsWith("/playlists")) return Response.json({ items: playlists.map((p) => ({ id: p.id, snippet: { title: p.title }, contentDetails: { itemCount: p.items.flat().length } })) });
    const list = url.searchParams.get("playlistId");
    if (list && list === broken) return Response.json({ error: { code: 404, errors: [{ reason: "playlistNotFound" }] } }, { status: 404 });
    const pages = list === shortsId ? shorts.map((ids) => ids.map((id) => ({ contentDetails: { videoId: id } }))) : playlists.find((p) => p.id === list)?.items;
    if (pages) {
      const page = Number(url.searchParams.get("pageToken") ?? 0);
      return Response.json({ items: pages[page], nextPageToken: pages[page + 1] ? String(page + 1) : undefined });
    }
    if (url.pathname.endsWith("/playlistItems")) return Response.json({ items: uploads.map((u) => ({ contentDetails: { videoId: u.id, videoPublishedAt: u.at }, status: { privacyStatus: u.privacy ?? "public" } })) });
    const asked = url.searchParams.get("id")!.split(",");
    // The API may send the videos in any order.
    return Response.json({ items: uploads.filter((u) => asked.includes(u.id)).reverse().map((u) => ({ id: u.id, snippet: { title: u.title, liveBroadcastContent: u.live ?? "none" }, contentDetails: { duration: u.time }, player: { embedWidth: u.size[0], embedHeight: u.size[1] } })) });
  });
  return requests;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("videos: from the YouTube API", () => {
  beforeEach(() => vi.stubEnv("YOUTUBE_API_KEY", " test-key "));

  it("lists the public ones that can be played, newest first, each with its own link", async () => {
    youtube();
    expect((await latestVideos(15)).map((v) => [v.title, v.url])).toEqual([
      ["A long interview", "https://www.youtube.com/watch?v=long_newest"],
      ["Snow & lights", "https://www.youtube.com/shorts/short_older"],
      ["Upright, but 4 minutes", "https://www.youtube.com/watch?v=upright_4mi"],
      ["Exactly 3 minutes", "https://www.youtube.com/shorts/short_3mins"],
      ["Wide, 40 seconds", "https://www.youtube.com/watch?v=wide_40secs"],
      ["No size given", "https://www.youtube.com/watch?v=size_unknow"],
      ["Upright, one hour", "https://www.youtube.com/watch?v=upright_1hr"],
    ]);
    expect((await latestVideos(2)).map((v) => v.publishedAt)).toEqual(["2026-12-29T04:06:59Z", "2026-12-24T09:57:00Z"]);
  });

  it("says when the list was read", async () => {
    youtube();
    const before = new Date().toISOString();
    const { videos, readAt } = await videoList();
    expect(videos).toHaveLength(7);
    expect(readAt! >= before && readAt! <= new Date().toISOString()).toBe(true);
  });

  it("sends the key in a header, never in the address", async () => {
    const requests = youtube();
    await latestVideos(6);
    expect(requests.map((r) => r.url.pathname)).toEqual(["/youtube/v3/channels", "/youtube/v3/playlistItems", "/youtube/v3/videos"]);
    expect(requests.every((r) => r.key === "test-key" && !r.url.href.includes("test-key"))).toBe(true);
  });

  it("goes on with the public feed when the API fails, and says why in the log without the key", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const requests = youtube({ api: 403 });
    expect((await latestVideos(6)).map((v) => v.title)).toEqual(["Video 1", "Video 2", "Video 3", "Video 4", "Video 5", "Video 6"]);
    expect(requests.at(-1)?.key).toBeNull();
    expect(log.mock.calls).toEqual([["Error: YouTube API channels 403 SERVICE_DISABLED. Reading the public feed instead."]]);
  });

  it("keeps a badly pasted key out of the log", async () => {
    vi.stubEnv("YOUTUBE_API_KEY", "secret-\nkey");
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    youtube();
    expect(await latestVideos(6)).toHaveLength(6);
    expect(log).toHaveBeenCalledOnce();
    expect(String(log.mock.calls[0])).not.toContain("secret");
  });

  it("is empty when nothing answers, so the pages still work", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    youtube({ api: 500, feedStatus: 503 });
    expect(await latestVideos(6)).toEqual([]);
  });
});

describe("the channel's numbers", () => {
  it("reads subscribers, views and videos as numbers", () => {
    expect(parseChannelStats({ items: [{ statistics: { viewCount: "48210", subscriberCount: "212", hiddenSubscriberCount: false, videoCount: "53" } }] })).toEqual({ subscribers: 212, views: 48210, videos: 53 });
  });

  it("leaves subscribers out when the channel hides them", () => {
    expect(parseChannelStats({ items: [{ statistics: { viewCount: "100", subscriberCount: "0", hiddenSubscriberCount: true, videoCount: "3" } }] })).toEqual({ subscribers: null, views: 100, videos: 3 });
  });

  it("gives nothing rather than a guess when a number is missing", () => {
    expect(parseChannelStats({})).toBeNull();
    expect(parseChannelStats({ items: [{}] })).toBeNull();
    expect(parseChannelStats({ items: [{ statistics: { subscriberCount: "212", videoCount: "53" } }] })).toBeNull();
    expect(parseChannelStats({ items: [{ statistics: { viewCount: "lots", videoCount: "53" } }] })).toBeNull();
  });

  it("asks once, with the key in a header", async () => {
    vi.stubEnv("YOUTUBE_API_KEY", " test-key ");
    const requests = youtube();
    expect(await channelStats()).toEqual({ subscribers: 212, views: 51499, videos: 53 });
    expect(requests).toHaveLength(1);
    expect(requests[0].key).toBe("test-key");
    expect(requests[0].url.href).not.toContain("test-key");
  });

  it("is left out without a key, or when YouTube fails", async () => {
    vi.stubEnv("YOUTUBE_API_KEY", "");
    const requests = youtube();
    expect(await channelStats()).toBeNull();
    expect(requests).toEqual([]);
    vi.stubEnv("YOUTUBE_API_KEY", "test-key");
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    youtube({ api: 403 });
    expect(await channelStats()).toBeNull();
    youtube({ statistics: {} });
    expect(await channelStats()).toBeNull();
    expect(log.mock.calls).toEqual([["Error: YouTube API channels 403 SERVICE_DISABLED. Leaving out the channel's numbers."], ["Error: YouTube API: no statistics. Leaving out the channel's numbers."]]);
  });
});

describe("playlists as rows of Shorts", () => {
  it("drops the \"| Shorts\" ending from a playlist's name", () => {
    expect(playlistTitle("City Life | Shorts ✨")).toBe("City Life");
    expect(playlistTitle("Street Interviews! | Shorts ✨")).toBe("Street Interviews!");
    expect(playlistTitle("Food in Astana")).toBe("Food in Astana");
    expect(playlistTitle("Shorts")).toBe("Shorts");
  });

  it("links to the playlist on YouTube", () => {
    expect(playlistUrl("PL_city_life")).toBe("https://www.youtube.com/playlist?list=PL_city_life");
  });

  it("shows a playlist's Shorts, newest first, and no playlist without Shorts", async () => {
    vi.stubEnv("YOUTUBE_API_KEY", "test-key");
    const requests = youtube();
    const older = { youtubeId: "short_older", title: "Snow & lights", publishedAt: "2026-12-24T09:57:00Z", url: "https://www.youtube.com/shorts/short_older" };
    const threeMinutes = { youtubeId: "short_3mins", title: "Exactly 3 minutes", publishedAt: "2026-12-19T09:00:00Z", url: "https://www.youtube.com/shorts/short_3mins" };
    expect(await channelPlaylists(15)).toEqual([{ id: "PL_city_life", title: "City Life", videos: [older, threeMinutes] }]);
    expect((await channelPlaylists(1))[0].videos).toEqual([older]);
    // An empty playlist costs no call.
    expect(requests.some((r) => r.url.searchParams.get("playlistId") === "PL_empty")).toBe(false);
    expect(requests.every((r) => r.key === "test-key" && !r.url.href.includes("test-key"))).toBe(true);
  });

  it("goes on without a playlist that fails", async () => {
    vi.stubEnv("YOUTUBE_API_KEY", "test-key");
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    youtube({ broken: "PL_interviews" });
    expect((await channelPlaylists(15)).map((p) => p.title)).toEqual(["City Life"]);
    expect(log.mock.calls).toEqual([["Error: YouTube API playlistItems 404 playlistNotFound. Leaving out one playlist."]]);
  });

  it("is left out without a key, or when YouTube fails", async () => {
    vi.stubEnv("YOUTUBE_API_KEY", "");
    const requests = youtube();
    expect(await channelPlaylists(15)).toEqual([]);
    expect(requests).toEqual([]);
    vi.stubEnv("YOUTUBE_API_KEY", "test-key");
    vi.spyOn(console, "error").mockImplementation(() => {});
    youtube({ api: 403 });
    expect(await channelPlaylists(15)).toEqual([]);
    youtube({ broken: shortsId });
    expect(await channelPlaylists(15)).toEqual([]);
  });
});

describe("videos: from the public feed, without a key", () => {
  beforeEach(() => vi.stubEnv("YOUTUBE_API_KEY", ""));

  it("reads Shorts and normal videos, each with its own link", () => {
    const xml = `<feed><title>Best in Kazakhstan</title>${entry("a_short-001", "shorts/", "Snow &amp; lights")}${entry("long_video1", "watch?v=", "A long interview")}</feed>`;
    expect(parseChannelFeed(xml)).toEqual([
      { youtubeId: "a_short-001", title: "Snow & lights", publishedAt, url: "https://www.youtube.com/shorts/a_short-001" },
      { youtubeId: "long_video1", title: "A long interview", publishedAt, url: "https://www.youtube.com/watch?v=long_video1" },
    ]);
  });

  it("gives the newest ones, up to the limit, and never asks the API", async () => {
    const requests = youtube();
    expect((await latestVideos(6)).map((v) => v.title)).toEqual(["Video 1", "Video 2", "Video 3", "Video 4", "Video 5", "Video 6"]);
    expect(await latestVideos(15)).toHaveLength(15);
    expect(requests.every((r) => r.url.hostname === "www.youtube.com")).toBe(true);
  });

  it("is empty when YouTube does not answer, so the pages still work", async () => {
    youtube({ feedStatus: 500 });
    expect(await latestVideos(6)).toEqual([]);
  });
});
