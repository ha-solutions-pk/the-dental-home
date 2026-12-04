import { ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";
import { clinic } from "@/lib/content";

/**
 * Floating WhatsApp button. Sits above the mobile action bar (which is
 * ~69px tall, so bottom-24 on mobile) and bottom-right on desktop.
 */
export function WhatsAppFloat() {
  return (
    <a
      href={clinic.whatsappBookUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with The Dental Home on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-24 right-4 z-[80] flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-xl shadow-black/20 transition-transform duration-200 hover:scale-105 hover:bg-[#1eb856] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366] focus-visible:ring-offset-2 active:scale-95 lg:bottom-6 lg:right-6"
    >
      <ChatBubbleLeftRightIcon className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
