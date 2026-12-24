import { MessageCircle } from "lucide-react";
import { businessInfo } from "@/data/business";

/** Shown when an enquiry was not saved. The form keeps what the visitor typed. */
export function EnquiryError({ onWhatsApp }: { onWhatsApp: () => void }) {
  return (
    <div role="alert" className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900 space-y-3">
      <p>
        <strong className="font-bold">Your enquiry was not sent.</strong> Your details are still here. Please try again,
        send them on WhatsApp, or call{" "}
        <a href={`tel:+${businessInfo.phoneClean}`} className="font-bold underline">
          {businessInfo.phonePrimary}
        </a>
        .
      </p>
      <button
        type="button"
        onClick={onWhatsApp}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-emerald-600 text-white font-bold cursor-pointer"
      >
        <MessageCircle className="h-4 w-4" />
        Send on WhatsApp
      </button>
    </div>
  );
}
