"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { businessInfo } from "@/data/business";
import { trackLead } from "@/lib/analytics";

const field = "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900";
const label = "block text-xs font-bold text-slate-700";

export function GroupEnquiry() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [whatsappText, setWhatsappText] = useState("Hi Gateway Holidays, I want to plan a group tour.");

  const whatsappUrl = `https://wa.me/${businessInfo.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const summary = [
      `Group enquiry (${data.groupType})`,
      `Organisation: ${data.organisation}`,
      `Group size: ${data.people}`,
      data.notes && `Notes: ${data.notes}`,
    ]
      .filter(Boolean)
      .join(". ");

    setWhatsappText(
      `Hi Gateway Holidays, I am ${data.name}. ${summary}. Destination: ${data.destination}. Month: ${data.month}. Days: ${data.days}. My number: ${data.phone}`
    );
    setStatus("sending");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          destination: `${data.groupType} tour: ${data.destination}`,
          travelMonth: data.month,
          durationDays: data.days,
          adults: data.people,
          children: "0",
          hotelCategory: "To be discussed",
          cabRequirement: "Group vehicle to be discussed",
          specialRequests: summary,
        }),
      });
      if (!res.ok) throw new Error(`Enquiry failed: ${res.status}`);
      setStatus("sent");
      trackLead("group_enquiry", data.destination);
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">College and corporate tours from Madurai</h1>
        <p className="mt-2 text-sm text-slate-600">
          Planning a trip for students or staff? Tell us about your group and we will get back to you with a plan.
        </p>

        {status === "sent" ? (
          <div role="status" className="mt-8 rounded-2xl border border-emerald-300 bg-emerald-50 p-6">
            <p className="text-lg font-bold text-emerald-900">We have received your enquiry.</p>
            <p className="mt-1 text-sm text-emerald-800">
              For anything urgent, call {businessInfo.phonePrimary}. Office hours: {businessInfo.officeHours}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className={label}>
              Trip for
              <select name="groupType" className={field} required>
                <option>College</option>
                <option>School</option>
                <option>Company</option>
                <option>Other group</option>
              </select>
            </label>
            <label className={label}>
              College or company name
              <input name="organisation" className={field} required autoComplete="organization" />
            </label>
            <label className={label}>
              Your name
              <input name="name" className={field} required autoComplete="name" />
            </label>
            <label className={label}>
              Mobile number
              <input
                name="phone"
                type="tel"
                className={field}
                required
                autoComplete="tel"
                pattern="(\+?91[ \-]?)?[6-9][0-9]{4}[ \-]?[0-9]{5}"
                title="Enter a 10 digit mobile number"
              />
            </label>
            <label className={label}>
              Number of people
              <input name="people" type="number" min={2} max={1000} className={field} required inputMode="numeric" />
            </label>
            <label className={label}>
              Number of days
              <input name="days" type="number" min={1} max={30} className={field} required inputMode="numeric" />
            </label>
            <label className={label}>
              Where to
              <input name="destination" className={field} required placeholder="Munnar, Ooty, not decided" />
            </label>
            <label className={label}>
              Travel month
              {/* "flexible" stops the API from saving a month as an exact start date */}
              <select name="month" className={field}>
                {["Not decided", "January", "February", "March", "April", "May", "June", "Later in the year"].map((m) => (
                  <option key={m} value={`${m} (dates flexible)`}>{m}</option>
                ))}
              </select>
            </label>
            <label className={`${label} sm:col-span-2`}>
              Anything else (optional)
              <textarea name="notes" rows={3} className={field} />
            </label>

            {status === "failed" && (
              <div role="alert" className="sm:col-span-2 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800">
                Your enquiry was not saved. Your details are still here.{" "}
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                  Send it on WhatsApp
                </a>{" "}
                or{" "}
                <a href={`tel:+${businessInfo.phoneClean}`} className="font-bold underline">
                  call {businessInfo.phonePrimary}
                </a>
                .
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="sm:col-span-2 py-3.5 rounded-xl bg-gradient-to-r from-[#E61E6E] via-[#F25C05] to-[#F59E0B] hover:opacity-90 disabled:opacity-60 text-white text-sm font-bold cursor-pointer"
            >
              {status === "sending" ? "Sending..." : "Send group enquiry"}
            </button>
            <p className="sm:col-span-2 text-xs text-slate-500">
              We use these details to reply to your enquiry. See our{" "}
              <Link href="/privacy-policy" className="underline">privacy policy</Link>.
            </p>
          </form>
        )}
      </main>
      <Footer />
    </div>
  );
}
