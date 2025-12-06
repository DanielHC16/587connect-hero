import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sta. Mesa 587 Connect - Official Barangay App",
  description: "The official information management system of Barangay 587, Sta. Mesa, Manila. Request documents, report problems, and get verified updates without lining up.",
  keywords: ["Barangay 587", "Sta. Mesa 587 Connect", "Sta. Mesa", "Manila", "Barangay Services", "Document Request"],
  icons: {
    icon: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-nunito antialiased">
        {children}
      </body>
    </html>
  );
}
