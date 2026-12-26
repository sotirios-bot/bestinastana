import { afterEach, describe, expect, it, vi } from "vitest";
import { latestVideos, parseChannelFeed } from "@/lib/data/videos";

const publishedAt = "2026-12-26T13:00:28+00:00";
const entry = (id: string, path: string, title: string) =>
  `<entry><yt:videoId>${id}</yt:videoId><title>${title}</title><link rel="alternate" href="https://www.youtube.com/${path}${id}"/><published>${publishedAt}</published></entry>`;

describe("videos: the channel's latest uploads", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("reads Shorts and normal videos, each with its own link", () => {
    const xml = `<feed><title>Best in Kazakhstan</title>${entry("a_short-001", "shorts/", "Snow &amp; lights")}${entry("long_video1", "watch?v=", "A long interview")}</feed>`;
    expect(parseChannelFeed(xml)).toEqual([
      { youtubeId: "a_short-001", title: "Snow & lights", publishedAt, url: "https://www.youtube.com/shorts/a_short-001" },
      { youtubeId: "long_video1", title: "A long interview", publishedAt, url: "https://www.youtube.com/watch?v=long_video1" },
    ]);
  });

  it("gives the newest ones, up to the limit", async () => {
    const xml = `<feed>${Array.from({ length: 15 }, (_, i) => entry(`video_${10 + i}`, i % 2 ? "watch?v=" : "shorts/", `Video ${i + 1}`)).join("")}</feed>`;
    vi.stubGlobal("fetch", async () => new Response(xml));
    expect((await latestVideos(6)).map((v) => v.title)).toEqual(["Video 1", "Video 2", "Video 3", "Video 4", "Video 5", "Video 6"]);
    expect(await latestVideos(15)).toHaveLength(15);
  });

  it("is empty when YouTube does not answer, so the pages still work", async () => {
    vi.stubGlobal("fetch", async () => new Response("", { status: 500 }));
    expect(await latestVideos(6)).toEqual([]);
  });
});
