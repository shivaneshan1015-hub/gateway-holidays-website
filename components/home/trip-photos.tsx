import Link from "next/link";
import { PhotoTile } from "@/components/gallery/photo-tile";
import { galleryPhotos, galleryTypes } from "@/data/gallery";

export function TripPhotos() {
  // Two from each trip type, so the strip shows the range of trips
  const photos = galleryTypes.flatMap((type) => galleryPhotos.filter((p) => p.type === type).slice(0, 2));

  return (
    <section className="py-16 bg-white border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 text-center">Moments from our trips</h2>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <PhotoTile key={photo.id} photo={photo} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/gallery" className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-[#E61E6E] via-[#F25C05] to-[#F59E0B] hover:opacity-90 text-white text-sm font-bold">
            See all trip photos
          </Link>
        </div>
      </div>
    </section>
  );
}
