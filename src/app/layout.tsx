import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rentwise | Equipment Rental Marketplace",
  description: "Rent equipment. Earn with your assets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      
      <body >{children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}