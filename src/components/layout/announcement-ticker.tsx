import Link from "next/link";
import { formatINR } from "@/lib/money";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/site";
import { isWhatsAppConfigured } from "@/lib/whatsapp";

type Announcement = { text: string; href?: string; enabled?: boolean };
type Message = { text: string; href?: string };

/**
 * Continuous announcement strip. The owner's message always leads; the other
 * messages come from live site configuration, so nothing here is invented.
 */
export function AnnouncementTicker({ announcement }: { announcement: Announcement | null }) {
  const messages: Message[] = [];

  if (announcement?.enabled && announcement.text) {
    messages.push({
      text: announcement.text.replace(/\s*\|\s*/g, " · "),
      href: announcement.href || "/shop",
    });
  }
  messages.push({ text: `Complimentary shipping over ${formatINR(FREE_SHIPPING_THRESHOLD)}`, href: "/shop" });
  messages.push({ text: "Made-to-measure guidance available", href: "/custom-measurements" });
  if (isWhatsAppConfigured()) messages.push({ text: "Chat with us on WhatsApp", href: "/contact" });

  const group = (interactive: boolean) => (
    <div className="ticker-group" aria-hidden={interactive ? undefined : true}>
      {messages.map((m, i) => (
        <span className="ticker-item" key={`${m.text}-${i}`}>
          {interactive && m.href ? (
            <Link href={m.href} className="ticker-link" tabIndex={i === 0 ? 0 : -1}>
              {m.text}
            </Link>
          ) : (
            m.text
          )}
          <span aria-hidden="true" className="ticker-star">
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="intro-enter ticker" aria-label="Store announcements">
      <div className="ticker-track">
        {group(true)}
        {group(false)}
      </div>
    </div>
  );
}
