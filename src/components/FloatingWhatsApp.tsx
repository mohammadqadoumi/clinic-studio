import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

// The round green button in the bottom corner of every page.
export default function FloatingWhatsApp({ label }: { label: string }) {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-5 end-5 z-50 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
