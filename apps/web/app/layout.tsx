import type { Metadata } from "next";
import type { ReactNode } from "react";
import { readPublicConfig } from "@ai360/config/public";
import { connection } from "next/server";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  const identity = readPublicConfig(process.env);
  return { title: identity.name, description: identity.description };
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  await connection();
  const { locale } = readPublicConfig(process.env);
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
