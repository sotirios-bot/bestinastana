import { describe, expect, it } from "vitest";
import { CITY } from "@/config/cities";
import astana from "@/config/cities/astana";
import { cityConfigSchema, defineCity } from "@/config/cities/schema";

describe("city config", () => {
  it("is valid", () => {
    expect(cityConfigSchema.safeParse(CITY).success).toBe(true);
  });

  it("gives the city's name in each of its languages", () => {
    for (const l of astana.locales) if (l !== astana.defaultLocale) expect(astana.localNames[l], l).toBeTruthy();
  });

  it("Astana matches the brief", () => {
    expect(astana).toMatchObject({
      slug: "astana",
      domain: "bestinastana.com",
      defaultLocale: "en",
      locales: ["en", "ru", "zh"],
      currency: "KZT",
      timezone: "Asia/Almaty",
      brandColor: "#FF8A3D",
      accentColor: "#2D1320",
      legalEntity: {
        name: "XYZ Lab Pte. Ltd.",
        registration: "UEN 202210553G",
        address: "160 Robinson Road, #14-04, Singapore Business Federation Center, Singapore 068914",
        url: "https://xyzlab.com",
        email: "hello@xyzlab.com",
      },
    });
    expect(CITY).toBe(astana);
  });

  it("rejects bad configs with a readable error", () => {
    expect(() => defineCity({ ...astana, slug: "Bad Slug" })).toThrow(/slug/);
    expect(() => defineCity({ ...astana, locales: ["ru"] })).toThrow(/defaultLocale/);
    expect(() => defineCity({ ...astana, bounds: [72, 51, 71, 52] })).toThrow(/bounds/);
    expect(() => defineCity({ ...astana, map: { ...astana.map, center: [10, 10] } })).toThrow(/inside bounds/);
    expect(() => defineCity({ ...astana, brandColor: "yellow" })).toThrow();
  });

  it("takes our WhatsApp number as digits with the country code", () => {
    expect(defineCity({ ...astana, whatsapp: "77012345678" }).whatsapp).toBe("77012345678");
    expect(() => defineCity({ ...astana, whatsapp: "+7 701 234 56 78" })).toThrow(/Digits only/);
  });
});
