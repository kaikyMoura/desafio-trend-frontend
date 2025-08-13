import { AlertProvider } from '@/components/common/Alert';
import '@fontsource-variable/lora';
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Client Manager",
  description: "Client Manager",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-lora bg-background min-h-screen">
        <AlertProvider>
          {children}
        </AlertProvider>
      </body>
    </html>
  );
}
