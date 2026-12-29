import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { latestVideos, parseChannelFeed, videoList } from "@/lib/data/videos";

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

/** Stands in for YouTube. Keeps every request, so the tests can look at them. */
function youtube({ api = 200, feedStatus = 200 } = {}) {
  const requests: { url: URL; key: string | null }[] = [];
  vi.stubGlobal("fetch", async (address: string, init?: RequestInit) => {
    const url = new URL(address);
    requests.push({ url, key: new Headers(init?.headers).get("X-Goog-Api-Key") });
    if (url.hostname === "www.youtube.com") return new Response(feedStatus === 200 ? feed : "busy", { status: feedStatus });
    if (api !== 200) return Response.json({ error: { code: api, details: [{ "@type": "ErrorInfo", reason: "SERVICE_DISABLED" }] } }, { status: api });
    if (url.pathname.endsWith("/channels")) return Response.json({ items: [{ contentDetails: { relatedPlaylists: { uploads: "UU_uploads" } } }] });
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
