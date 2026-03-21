import type { Metadata } from "next";
import { Poppins, Sora } from "next/font/google";
import "./globals.css";
import { AppHeader } from "@/components/layout/app-header";
import { BookingProvider } from "@/state/booking-context";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700"],
});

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
      <body className={`${poppins.variable} ${sora.variable}`}>
        <BookingProvider>
          <AppHeader />
          {children}
        </BookingProvider>
      </body>
    </html>
  );
}
