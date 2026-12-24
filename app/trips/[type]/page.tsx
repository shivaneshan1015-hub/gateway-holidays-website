import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TripList } from "@/components/trips/trip-list";
import { getToursForTripType, tripTypes } from "@/data/trip-types";

interface PageProps {
  params: Promise<{ type: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return tripTypes.map((t) => ({ type: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { type } = await params;
  const trip = tripTypes.find((t) => t.slug === type);
  if (!trip) return {};
  return {
    title: { absolute: trip.metaTitle },
    description: trip.intro,
    alternates: { canonical: `https://gatewayholidays.in/trips/${trip.slug}` },
  };
}

export default async function TripTypePage({ params }: PageProps) {
  const { type } = await params;
  const trip = tripTypes.find((t) => t.slug === type);
  if (!trip) notFound();

  const tours = getToursForTripType(trip).map(({ slug, title, subtitle, image, duration, destination }) => ({
    slug,
    title,
    subtitle,
    image,
    duration,
    destination,
  }));

  return <TripList heading={trip.heading} intro={trip.intro} tours={tours} />;
}
