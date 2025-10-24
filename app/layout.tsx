// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Header from '@/components/layout/Header';
import Navigation from '@/components/layout/Navigation';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CRM CASATIC",
  description: "Sistema de Gestión de Clientes y Membresías",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Header />
        <Navigation />
        <main className="min-h-screen pt-5">{children}</main>
        <Toaster />
      </body>
    </html>
  );
}