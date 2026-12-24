import { tourPackages, TourPackage } from "@/data/tours";

export interface TripType {
  slug: string;
  name: string;
  /** Short name used on filter buttons. */
  label: string;
  menuText: string;
  heading: string;
  intro: string;
  metaTitle: string;
  /** Tour theme that belongs to this trip type. */
  theme: TourPackage["theme"];
  /** Tours from other themes that are also sold as this trip type. Add slugs from data/tours.ts. */
  extraSlugs: string[];
}

export const tripTypes: TripType[] = [
  {
    slug: "family",
    name: "Family Trips",
    label: "Family",
    menuText: "Holidays for parents, children and elders",
    heading: "Family tour packages from Madurai",
    intro: "Pick a trip your family likes and we will plan the days around you.",
    metaTitle: "Family Tour Packages from Madurai | Gateway Holidays",
    theme: "Family",
    extraSlugs: [],
  },
  {
    slug: "honeymoon",
    name: "Honeymoon Trips",
    label: "Honeymoon",
    menuText: "Trips for newly married couples",
    heading: "Honeymoon packages from Madurai",
    intro: "Trips for two. Tell us your dates and what you both enjoy.",
    metaTitle: "Honeymoon Packages from Madurai | Gateway Holidays",
    theme: "Honeymoon",
    extraSlugs: [], // To confirm: which other tours are sold as honeymoon trips?
  },
  {
    slug: "pilgrimage",
    name: "Pilgrimage Tours",
    label: "Pilgrimage",
    menuText: "Temple and pilgrimage trips",
    heading: "Pilgrimage tour packages from Madurai",
    intro: "Temple and pilgrimage trips, planned around your darshan and travel days.",
    metaTitle: "Pilgrimage Tour Packages from Madurai | Gateway Holidays",
    theme: "Pilgrimage",
    extraSlugs: [],
  },
  {
    slug: "adventure",
    name: "Adventure Trips",
    label: "Adventure",
    menuText: "Treks, safaris and theme parks",
    heading: "Adventure tour packages from Madurai",
    intro: "Treks, jeep safaris and theme park trips, planned around your group.",
    metaTitle: "Adventure Tour Packages from Madurai | Gateway Holidays",
    theme: "Adventure",
    extraSlugs: [],
  },
  {
    slug: "luxury",
    name: "Luxury Trips",
    label: "Luxury",
    menuText: "Holidays abroad, such as Bali and Singapore",
    heading: "Luxury holiday packages from Madurai",
    intro: "Holidays abroad, planned around your dates.",
    metaTitle: "Luxury Holiday Packages from Madurai | Gateway Holidays",
    theme: "Luxury",
    extraSlugs: [],
  },
];

export const groupTripPage = {
  href: "/trips/college-corporate",
  name: "College & Corporate",
  menuText: "Group tours for colleges, schools and companies",
};

export function getToursForTripType(type: TripType): TourPackage[] {
  return tourPackages.filter((t) => t.theme === type.theme || type.extraSlugs.includes(t.slug));
}
