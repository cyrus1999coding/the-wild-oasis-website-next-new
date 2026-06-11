import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import "./_styles/global.css";
import Logo from "@/app/_components/Logo";
import Navigation from "@/app/_components/Navigation";

export const metadata = {
  title: "The Wild Oasis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppRouterCacheProvider>
      <html lang="en">
        <body className="bg-primary-950 min-h-screen">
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
