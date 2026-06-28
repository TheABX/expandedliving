import { QuoteProvider } from "@/components/QuoteProvider";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Expanded Living | Expandable & Transportable Homes",
  description:
    "Premium expandable and transportable homes delivered to your site. Modern living spaces for granny flats, rentals, guest accommodation and lifestyle properties across Australia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU">
      <body className="font-sans antialiased">
        <QuoteProvider>{children}</QuoteProvider>
      </body>
    </html>
  );
}
