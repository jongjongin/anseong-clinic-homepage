"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import EventPopup from "@/components/site/event-popup";
import FloatingButtons from "@/components/site/floating-buttons";
import { OPEN_RESERVE_SHEET_EVENT } from "@/components/site/reserve-cta-button";
import QuickReserveBar from "@/components/site/quick-reserve-bar";
import ReserveSheet from "@/components/site/reserve-sheet";
import SiteMobileBar from "@/components/site/site-mobile-bar";
import type { SiteEvent } from "@/lib/event-time";
import { isGuidePath } from "@/lib/guide-i18n";

type ReserveSheetContextValue = {
  openSheet: () => void;
};

const ReserveSheetContext = createContext<ReserveSheetContextValue>({
  openSheet: () => {},
});

export const useReserveSheet = () => useContext(ReserveSheetContext);

export default function GlobalOverlays({ events = [] }: { events?: SiteEvent[] }) {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [prefillMessage, setPrefillMessage] = useState("");
  const isGuidePage = isGuidePath(pathname);

  useEffect(() => {
    if (isGuidePage) return;
    const openSheet = (event: Event) => {
      const detail = (event as CustomEvent<{ message?: string }>).detail;
      setPrefillMessage(detail?.message ?? "");
      setIsSheetOpen(true);
    };
    window.addEventListener(OPEN_RESERVE_SHEET_EVENT, openSheet);
    return () => window.removeEventListener(OPEN_RESERVE_SHEET_EVENT, openSheet);
  }, [isGuidePage]);

  if (isGuidePage) {
    return null;
  }

  return (
    <ReserveSheetContext.Provider value={{ openSheet: () => setIsSheetOpen(true) }}>
      <FloatingButtons onReserveClick={() => setIsSheetOpen(true)} />
      <QuickReserveBar />
      <SiteMobileBar onReserveClick={() => setIsSheetOpen(true)} />
      <ReserveSheet
        open={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        prefillMessage={prefillMessage}
      />
      <EventPopup events={events} />
    </ReserveSheetContext.Provider>
  );
}
