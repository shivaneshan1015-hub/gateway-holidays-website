"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { StickyMobileCTA } from "@/components/ui/sticky-mobile-cta";
import { EnquiryModal } from "@/components/tours/enquiry-modal";

export interface TripCard {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  duration: string;
  destination: string;
}

export function TripList({ heading, intro, tours }: { heading: string; intro: string; tours: TripCard[] }) {
  // null = closed; "" = opened without a tour in mind
  const [quoteFor, setQuoteFor] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar onOpenEnquiry={() => setQuoteFor("")} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">{heading}</h1>
        <p className="mt-2 text-sm text-slate-600 max-w-2xl">{intro}</p>

        <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tours.map((tour) => (
            <li key={tour.slug} className="rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-md flex flex-col">
              <div className="relative h-52 w-full">
                <Image
                  src={tour.image}
                  alt={tour.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col gap-3">
                <h2 className="text-lg font-bold text-slate-900">{tour.title}</h2>
                <p className="text-xs text-slate-600 line-clamp-2">{tour.subtitle}</p>
                <div className="flex flex-wrap gap-3 text-xs text-slate-700">
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{tour.duration}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{tour.destination}</span>
                </div>
                <div className="mt-auto pt-3 flex gap-3">
                  <Link
                    href={`/tours/${tour.slug}`}
                    className="flex-1 text-center py-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-bold text-slate-800"
                  >
                    Full Itinerary
                  </Link>
                  <button
                    type="button"
                    onClick={() => setQuoteFor(tour.title)}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#E61E6E] via-[#F25C05] to-[#F59E0B] hover:opacity-90 text-white text-xs font-bold cursor-pointer"
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
      <StickyMobileCTA onOpenEnquiry={() => setQuoteFor("")} />
      <EnquiryModal
        key={quoteFor ?? "closed"}
        isOpen={quoteFor !== null}
        onClose={() => setQuoteFor(null)}
        defaultDestination={quoteFor || undefined}
      />
    </div>
  );
}
