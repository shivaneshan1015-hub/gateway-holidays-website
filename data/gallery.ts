/**
 * Real trip photos only, shared with permission. No stock or AI images.
 *
 * To add a photo: put the file in public/images/gallery/ and set `src` on an entry,
 * e.g. { src: "/images/gallery/munnar-1.webp", caption: "Munnar, May 2026", type: "Family" }.
 * Entries without `src` show as placeholders.
 */
export const galleryTypes = ["Family", "Honeymoon", "Pilgrimage", "College & Corporate"] as const;

export type GalleryType = (typeof galleryTypes)[number];

export interface GalleryPhoto {
  id: string;
  type: GalleryType;
  caption: string;
  src?: string;
}

export const galleryPhotos: GalleryPhoto[] = galleryTypes.flatMap((type) =>
  [1, 2, 3, 4].map((n) => ({
    id: `${type}-${n}`,
    type,
    caption: "Trip name, month and year",
  }))
);
