import Image from "next/image";
import { Camera } from "lucide-react";
import { GalleryPhoto } from "@/data/gallery";

export function PhotoTile({ photo }: { photo: GalleryPhoto }) {
  return (
    <figure className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
      <div className="relative aspect-[4/3] bg-slate-100">
        {photo.src ? (
          <Image src={photo.src} alt={photo.caption} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
        ) : (
          <div className="absolute inset-0 m-2 flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 text-slate-500 text-center px-2">
            <Camera className="h-6 w-6" aria-hidden="true" />
            <span className="text-xs font-bold">Your trip photo here</span>
          </div>
        )}
      </div>
      <figcaption className="px-3 py-2 text-xs text-slate-600">
        <span className="block font-bold text-slate-900">{photo.type}</span>
        {photo.caption}
      </figcaption>
    </figure>
  );
}
