import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "CAELAN — Everyday, Elevated",
  description: "CAELAN resmi online mağaza.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}
