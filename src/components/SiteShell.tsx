"use client";

import type { ReactNode } from "react";
import { BookingProvider } from "@/context/BookingContext";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BookingModal } from "./BookingModal";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { AmbientLife } from "./AmbientLife";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <BookingProvider>
      <AmbientLife />
      <div className="site-canvas relative z-10 flex w-full flex-col">
        <Navbar />
        <main className="min-w-0 w-full flex-1">{children}</main>
        <Footer />
      </div>
      <BookingModal />
      <WhatsAppFloat />
    </BookingProvider>
  );
}
