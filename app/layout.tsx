import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import "./_styles/globals.css";
import { Metadata } from "next";
import type { ReactNode } from "react";

import { Josefin_Sans } from "next/font/google";
import Header from "@/app/_components/Header";
import { ReservationProvider } from "./_components/ReservationContext";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
  // weight
});

console.log(josefin);
// Title of all the pages
// export const metadata: Metadata = {
//   title: "The Wild Oasis",
// };

// Improved metadata ( advanced configuration )
export const metadata: Metadata = {
  title: {
    template: "%s / The Wild Oasis",
    default: "Welcome / The Wild Oasis",
  },

  description:
    "Luxurios cabin hotel, located in the heart of the italian Dolomites, surronded by beatiful mountains and dark forests",
};

type RootLayoutProps = {
  children: ReactNode;
};

// or
// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) { ... }

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <AppRouterCacheProvider>
      <html lang="en">
        <body
          className={`${josefin.className} antialiased bg-primary-950 min-h-screen flex flex-col relative`}
        >
          <Header />
          {/* 🔑 grid itself make it to take all the veridtical itself */}
          <div className="flex-1 grid px-8 py-12 ">
            <main className="mx-auto max-w-7xl w-full">
              <ReservationProvider>{children}</ReservationProvider>
            </main>
          </div>
        </body>
      </html>
    </AppRouterCacheProvider>
  );
}
