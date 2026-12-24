"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { StickyMobileCTA } from "@/components/ui/sticky-mobile-cta";
import { EnquiryModal } from "@/components/tours/enquiry-modal";
import { PhotoTile } from "@/components/gallery/photo-tile";
import { galleryPhotos, galleryTypes, GalleryType } from "@/data/gallery";

export function GalleryView() {
  const [filter, setFilter] = useState<GalleryType | "All">("All");
  const [modalOpen, setModalOpen] = useState(false);
  const photos = galleryPhotos.filter((p) => filter === "All" || p.type === filter);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar onOpenEnquiry={() => setModalOpen(true)} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">Trip photos</h1>
        <p className="mt-2 text-sm text-slate-600">Real moments from trips we have planned.</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {(["All", ...galleryTypes] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFilter(type)}
              aria-pressed={filter === type}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                filter === type ? "bg-gradient-to-r from-[#E61E6E] via-[#F25C05] to-[#F59E0B] text-white border-transparent" : "bg-white text-slate-700 border-slate-200"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <PhotoTile key={photo.id} photo={photo} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#E61E6E] via-[#F25C05] to-[#F59E0B] hover:opacity-90 text-white text-sm font-bold cursor-pointer"
          >
            Plan a trip like this
          </button>
        </div>
      </main>
      <Footer />
      <StickyMobileCTA onOpenEnquiry={() => setModalOpen(true)} />
      <EnquiryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
