import type { Metadata } from "next";
import { GalleryView } from "./gallery-view";
import { galleryPhotos } from "@/data/gallery";

export const metadata: Metadata = {
  title: { absolute: "Trip Photos | Gateway Holidays" },
  description: "Photos from Gateway Holidays trips.",
  alternates: { canonical: "https://gatewayholidays.in/gallery" },
  // Keep the page out of Google while it only has placeholders
  robots: galleryPhotos.some((p) => p.src) ? undefined : { index: false, follow: true },
};

export default function GalleryPage() {
  return <GalleryView />;
}
