import type { Metadata } from "next";
import { GroupEnquiry } from "./group-enquiry";

export const metadata: Metadata = {
  title: { absolute: "College & Corporate Tours from Madurai | Gateway Holidays" },
  description: "Group tour enquiries for colleges, schools and companies from Madurai.",
  alternates: { canonical: "https://gatewayholidays.in/trips/college-corporate" },
};

export default function CollegeCorporatePage() {
  return <GroupEnquiry />;
}
