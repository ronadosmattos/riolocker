import type { Metadata } from "next";
import "./globals.css";
import { AppHeader } from "@/components/layout/app-header";
import { BookingProvider } from "@/state/booking-context";

export const metadata: Metadata = {
  title: "Rio Locker",
  description: "Locação prática e segura de armários para bagagens em Copacabana.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <BookingProvider>
          <AppHeader />
          <div className="app-header-spacer" aria-hidden="true" />
          {children}
        </BookingProvider>
      </body>
    </html>
  );
}
