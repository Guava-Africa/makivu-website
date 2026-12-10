import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "./site-chrome";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Makivu Mining | Coal, Aggregates & Bricks in Zimbabwe",
    template: "%s | Makivu Mining",
  },
  description: "Makivu Mining supplies bulk coal, quarry aggregates and bricks from Kwekwe, Zimbabwe.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZW">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
