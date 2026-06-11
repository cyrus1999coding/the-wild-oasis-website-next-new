import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import "./_styles/globals.css";
import Logo from "@/app/_components/Logo";
import Navigation from "@/app/_components/Navigation";
import { Metadata } from "next";

import { Josefin_Sans } from "next/font/google";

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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppRouterCacheProvider>
      <html lang="en">
        <body className={`${josefin.className} bg-primary-950 min-h-screen`}>
          <header>
            <Logo />
            <Navigation />
          </header>

          <main>{children}</main>

          <footer>Copyright by The Wild Oasis</footer>
        </body>
      </html>
    </AppRouterCacheProvider>
  );
}
