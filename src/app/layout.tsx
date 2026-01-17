import type { Metadata } from "next";

import "./globals.css";



export const metadata: Metadata = {
  title: "product delivery system",
  description: "product delivery system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="w-full min-h-screen bg-linear-to-b from-blue-200 via-white to-blue-200">
        {children}
      </body>
    </html>
  );
}
