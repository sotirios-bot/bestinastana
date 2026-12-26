import { describe, expect, it } from "vitest";
import { BOOKING_PLATFORMS, SPOTS } from "@/content/astana/guides";
import { googleDirectionsUrl, twoGisDirectionsUrl } from "@/lib/ui/maps";

describe("directions links", () => {
  const baiterek = { lat: 51.12823, lng: 71.430542 };

  it("Google Maps: destination only, so it starts from the visitor", () => {
    expect(googleDirectionsUrl(baiterek)).toBe("https://www.google.com/maps/dir/?api=1&destination=51.12823%2C71.430542");
    expect(googleDirectionsUrl("Khan Shatyr, Astana")).toBe("https://www.google.com/maps/dir/?api=1&destination=Khan%20Shatyr%2C%20Astana");
  });

  it("2GIS: empty start, then longitude,latitude", () => {
    expect(twoGisDirectionsUrl(baiterek)).toBe("https://2gis.kz/astana/directions/points/%7C71.430542%2C51.12823");
    expect(twoGisDirectionsUrl("Khan Shatyr, Astana")).toBe("https://2gis.kz/astana/search/Khan%20Shatyr%2C%20Astana");
  });
});

describe("booking links", () => {
  it("plain https links with no tracking codes", () => {
    for (const p of BOOKING_PLATFORMS) {
      const url = new URL(p.url("Lake Burabay"));
      expect(url.protocol).toBe("https:");
      expect(url.href, p.key).not.toMatch(/partner|aff|aid=|pid=|mcid|utm_/i);
    }
  });

  it("searches for the trip where the site has a search link, else opens its Astana page", () => {
    const search = ["getyourguide", "viator", "tripadvisor"];
    for (const p of BOOKING_PLATFORMS) {
      const href = p.url("Lake Burabay");
      if (search.includes(p.key)) expect(href, p.key).toMatch(/Lake(%20|\+)Burabay/);
      else expect(href.toLowerCase(), p.key).toContain("astana");
    }
  });

  it("Russian-only sites show on the Russian pages only", () => {
    for (const key of ["tripster", "sputnik8"]) {
      expect(BOOKING_PLATFORMS.find((p) => p.key === key)?.languages, key).toEqual(["ru"]);
    }
  });

  it("every day trip has a search phrase", () => {
    for (const s of SPOTS.filter((x) => x.kind === "trip")) expect(s.query, s.id).toMatch(/\w{4,}/);
  });
});
