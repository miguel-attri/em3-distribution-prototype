import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EM3 Distribution Automation",
  description: "Attorney distribution automation dashboard for EM3 Law Firm",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
