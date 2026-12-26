import { afterEach, describe, expect, it, vi } from "vitest";
import { feedUrls, latestVideos, parseShorts } from "@/lib/data/videos";

const entry = (id: string, path: string, title: string) =>
  `<entry><yt:videoId>${id}</yt:videoId><title>${title}</title><link rel="alternate" href="https://www.youtube.com/${path}${id}"/><published>2026-12-26T13:00:28+00:00</published></entry>`;

describe("videos: only the channel's Shorts", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("keeps Shorts and leaves long videos out", () => {
    const xml = `<feed><title>Best in Kazakhstan</title>${entry("long_video1", "watch?v=", "A long interview")}${entry("a_short-001", "shorts/", "Snow &amp; lights")}</feed>`;
    expect(parseShorts(xml)).toEqual([{ youtubeId: "a_short-001", title: "Snow & lights", publishedAt: "2026-12-26T13:00:28+00:00" }]);
  });

  it("reads YouTube's list of Shorts first, then the feed of all videos", () => {
    expect(feedUrls("UCabc-123")).toEqual(["https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHabc-123", "https://www.youtube.com/feeds/videos.xml?channel_id=UCabc-123"]);
  });

  it("without YouTube's list of Shorts, takes the Shorts from the feed of all videos", async () => {
    const all = `<feed>${entry("long_video1", "watch?v=", "A long interview")}${entry("a_short-001", "shorts/", "Snow")}</feed>`;
    vi.stubGlobal("fetch", async (url: string) => (url.includes("playlist_id=") ? new Response("", { status: 404 }) : new Response(all)));
    expect((await latestVideos(15)).map((v) => v.youtubeId)).toEqual(["a_short-001"]);
  });
});
