"use client";

import { PhoneIcon, ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";
import { clinic } from "@/lib/content";

/**
 * Sticky bottom action bar on mobile (thumb-reachable Call + WhatsApp) — in
 * Pakistan WhatsApp is how patients actually book, so it gets the primary
 * slot. Hidden on desktop, where the header carries the call-to-action.
 */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[70] border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur lg:hidden">
      <div className="grid grid-cols-2 gap-2 px-3 py-2.5">
        <a
          href={`tel:${clinic.phoneTel}`}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-plum-800 px-4 font-bold text-plum-800 transition duration-200 hover:bg-plum-50 active:scale-[0.98]"
        >
          <PhoneIcon className="h-5 w-5" aria-hidden="true" />
          Call
        </a>
        <a
          href={clinic.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25d366] px-4 font-bold text-white transition duration-200 hover:bg-[#1eb856] active:scale-[0.98]"
        >
          <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
