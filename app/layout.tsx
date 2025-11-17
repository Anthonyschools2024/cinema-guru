import type { Metadata } from "next";
import "@/app/global.css";

export const metadata: Metadata = {
  title: "Cinema Guru",
  description: "Your personal movie tracker.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-brand-dark-blue text-white">{children}</body>
    </html>
  );
}