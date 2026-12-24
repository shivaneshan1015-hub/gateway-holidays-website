import Link from "next/link";
import { Compass, Gem, Heart, Landmark, Users, GraduationCap, ChevronRight } from "lucide-react";
import { getToursForTripType, groupTripPage, tripTypes } from "@/data/trip-types";

const icons: Record<string, typeof Users> = {
  family: Users,
  honeymoon: Heart,
  pilgrimage: Landmark,
  adventure: Compass,
  luxury: Gem,
};

export function TripTypes() {
  const cards = [
    ...tripTypes.map((t) => ({
      href: `/trips/${t.slug}`,
      name: t.name,
      text: t.menuText,
      action: `See ${getToursForTripType(t).length} tours`,
      Icon: icons[t.slug] ?? Compass,
    })),
    {
      href: groupTripPage.href,
      name: groupTripPage.name,
      text: groupTripPage.menuText,
      action: "Send group enquiry",
      Icon: GraduationCap,
    },
  ];

  return (
    <section className="py-16 bg-slate-50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 text-center">
          What kind of <span className="text-gradient-brand">trip</span> are you planning?
        </h2>
        <ul className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map(({ href, name, text, action, Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="h-full flex flex-col gap-3 p-4 sm:p-6 rounded-3xl bg-white border border-slate-200 hover:border-amber-300 hover:shadow-lg transition-all"
              >
                <span className="h-11 w-11 rounded-2xl bg-gradient-to-r from-[#E61E6E] via-[#F25C05] to-[#F59E0B] text-white flex items-center justify-center">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm sm:text-base font-bold text-slate-900">{name}</span>
                <span className="text-xs text-slate-600">{text}</span>
                <span className="mt-auto flex items-center gap-1 text-xs font-bold text-[#E61E6E]">
                  {action}
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
