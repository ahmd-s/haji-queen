"use client";

import Link from "next/link";
import { ArrowRight, ClipboardList, MessageCircle, Sparkles } from "lucide-react";
import { Sheet, SheetHeader } from "@/components/storefront/sheet";
import { isWhatsAppConfigured, waLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/**
 * Customer access entry point. We do not pretend to authenticate: orders are
 * tracked with the order number + phone, and "join" starts a WhatsApp note.
 */
export type AccountTab = "signin" | "join";

export function AccountDialog({
  open,
  onClose,
  tab,
  onTab,
  invited = false,
}: {
  open: boolean;
  onClose: () => void;
  tab: AccountTab;
  onTab: (tab: AccountTab) => void;
  /** Opened by the timed invitation rather than by the customer: offers a plain "Not now". */
  invited?: boolean;
}) {
  const setTab = onTab;
  const whatsapp = isWhatsAppConfigured();

  return (
    <Sheet open={open} onClose={onClose} side="center" label="Sign in or join Haji Queens" className="account-sheet">
      <SheetHeader title="Welcome to Haji Queens" onClose={onClose} closeLabel="Close welcome panel" />
      <div className="account-body">
        <p className="account-kicker">
          <Sparkles className="size-3.5" strokeWidth={1.5} />
          Your Haji Queens space
        </p>

        <div className="account-tabs" role="tablist" aria-label="Customer access">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "signin"}
            onClick={() => setTab("signin")}
            className={cn("account-tab", tab === "signin" && "account-tab-active")}
          >
            Sign in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "join"}
            onClick={() => setTab("join")}
            className={cn("account-tab", tab === "join" && "account-tab-active")}
          >
            Join us
          </button>
        </div>

        {tab === "signin" ? (
          <div role="tabpanel" className="account-panel">
            <h2 className="t-head account-title">Good to see you again.</h2>
            <p className="account-copy">
              No password needed. Check your order with the order number and the phone number used at checkout.
            </p>
            <Link href="/account" onClick={onClose} className="btn btn-solid w-full">
              <ClipboardList className="size-4" strokeWidth={1.6} />
              Track my order
              <ArrowRight className="size-4" strokeWidth={1.6} />
            </Link>
            {whatsapp && (
              <a
                href={waLink("Hello Haji Queens! I need help finding my order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="account-secondary"
              >
                <MessageCircle className="size-4" strokeWidth={1.6} />
                Ask us to help find your order
              </a>
            )}
          </div>
        ) : (
          <div role="tabpanel" className="account-panel">
            <h2 className="t-head account-title">Be first to see what&apos;s new.</h2>
            <p className="account-copy">
              Get first look at new pieces, styling notes and made-to-measure guidance from our team.
            </p>
            {whatsapp ? (
              <a
                href={waLink("Hello Haji Queens! I'd like to join your updates list.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid w-full"
              >
                <MessageCircle className="size-4" strokeWidth={1.6} />
                Join on WhatsApp
                <ArrowRight className="size-4" strokeWidth={1.6} />
              </a>
            ) : (
              <Link href="/contact" onClick={onClose} className="btn btn-solid w-full">
                Get in touch
                <ArrowRight className="size-4" strokeWidth={1.6} />
              </Link>
            )}
            <Link href="/shop" onClick={onClose} className="account-secondary">
              Explore the collection instead
            </Link>
          </div>
        )}

        {invited && (
          <button type="button" onClick={onClose} className="account-dismiss">
            Not now, keep browsing
          </button>
        )}
        <p className="account-note">We never ask for card details or a password here.</p>
      </div>
    </Sheet>
  );
}
