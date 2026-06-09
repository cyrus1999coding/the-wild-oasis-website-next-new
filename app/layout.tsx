import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

import Logo from "./components/Logo";
import Navigation from "./components/Navigation";

export const metadata = {
  title: "The Wild Oasis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <header>
            <Logo />
            <Navigation />
          </header>
          
          <main>{children}</main>
          
          <footer>Copyright by The Wild Oasis</footer>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
