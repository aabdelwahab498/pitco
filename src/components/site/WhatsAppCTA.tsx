import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { company } from "@/content/company";

export function WhatsAppCTA() {
  return (
    <>
      <a
        href={company.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className="fixed bottom-6 left-6 z-40 hidden size-14 items-center justify-center rounded-full bg-leaf text-primary-foreground shadow-lg transition-transform hover:scale-105 md:flex"
      >
        <MessageCircle className="size-6" />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t bg-background/95 backdrop-blur md:hidden">
        <a href={company.phoneHref} className="flex flex-col items-center gap-1 py-2.5 text-xs text-forest"><Phone className="size-5" aria-hidden />اتصال</a>
        <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-2.5 text-xs text-forest"><MessageCircle className="size-5" aria-hidden />واتساب</a>
        <Link to="/request-quote" className="flex items-center justify-center bg-forest text-sm font-semibold text-primary-foreground">عرض سعر</Link>
      </div>
    </>
  );
}
