import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FFDG Ranked Rivals — Funny Friday Gang",
  description: "The Funny Friday Gang's daily Solo/Duo ranked challenge.",
  metadataBase: new URL(process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  openGraph: { title: "FFDG Ranked Rivals", description: "Seven rivals. One ladder. Every game counts.", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "FFDG Ranked Rivals", description: "Seven rivals. One ladder. Every game counts.", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
