import type { Metadata } from "next";
import { Suspense } from "react";
import { GuideCards } from "@/components/guide/RelatedGuides";
import { AboutCity } from "@/components/home/AboutCity";
import { BusinessBand } from "@/components/home/BusinessBand";
import { ChannelSection } from "@/components/home/ChannelSection";
import { Hero } from "@/components/home/Hero";
import { HistoryTimeline } from "@/components/home/HistoryTimeline";
import { MetroBuses } from "@/components/home/MetroBuses";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { guidesText, HOME_DAY_TRIP, spotById } from "@/content";
import { getHref } from "@/lib/city/links";
import { getCity, getCityName, getLocale, getT } from "@/lib/city/server";
import { channelStats, latestVideos } from "@/lib/data/videos";
import { LANGUAGE_TAG } from "@/lib/i18n/locales";
import { subscribeUrl } from "@/lib/nav";
import { pageAlternates } from "@/lib/seo/alternates";
import { website } from "@/lib/seo/jsonld";

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: await pageAlternates("/") };
}

export default async function HomePage() {
  const [city, locale, t, href, cityName] = await Promise.all([getCity(), getLocale(), getT(), getHref(), getCityName()]);
  const [videos, stats] = await Promise.all([latestVideos(6), channelStats()]);
  const subscribe = subscribeUrl(city.social.youtube);
  const [lng, lat] = city.map.center;
  // The "About Astana" card also shows the weather at this day trip, linking to its card on Day trips.
  const spot = spotById(HOME_DAY_TRIP);
  const spotText = spot ? guidesText(locale).spots[spot.id] : undefined;
  const trip = spot?.lat !== undefined && spot.lng !== undefined && spotText ? { name: spotText.short ?? spotText.name, lat: spot.lat, lng: spot.lng, altitude: spot.altitude, href: `${href("/day-trips")}#spot-${spot.id}` } : undefined;

  return (
    <>
      <JsonLd data={website(city, t("meta.description"), LANGUAGE_TAG[locale])} />
      <Hero t={t} href={href} latest={videos[0] ?? null} youtube={city.social.youtube} subscribe={subscribe} channelName={city.channelName} channelHandle={city.channelHandle} />

      <Section id="guides" tone="cream" emoji="🗺️" eyebrow={t("home.guidesEyebrow")} title={t("home.guidesTitle")} lead={t("home.guidesLead")}>
        <GuideCards t={t} href={href} />
      </Section>

      <ChannelSection t={t} videos={videos} locale={locale} subscribe={subscribe} tiktok={city.social.tiktok} stats={stats} more={{ href: href("/videos"), label: t("home.seeAllVideos") }} />

      {/* Live weather: streamed in, so the rest of the page stays static. */}
      {/* The placeholder is as tall as the section on each screen size (measured in English at 390, 640, 768 and 1024+ px wide, with the forecast, sun times and day trip line showing), so the page does not jump when it arrives. */}
      <Suspense fallback={<section className="min-h-[80.375rem] bg-sand sm:min-h-[64.75rem] md:min-h-[63.75rem] lg:min-h-[47rem]" aria-hidden="true" />}>
        <AboutCity t={t} cityName={cityName} lat={lat} lng={lng} timeZone={city.timezone} locale={locale} trip={trip} />
      </Suspense>
      <HistoryTimeline t={t} cityName={cityName} locale={locale} />
      <MetroBuses t={t} locale={locale} more={{ href: href("/getting-around"), label: t("nav.gettingAround") }} />
      <BusinessBand t={t} href={href("/for-business")} />
    </>
  );
}
