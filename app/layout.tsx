import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import StoreProvider from "./StoreProvider";

export const metadata: Metadata = {
  title: "ЛР9 Redux",
  description: "Лабораторна робота 9 — Redux у Next.js",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk">
      <body>
        <Suspense fallback={<p className="p-6">Завантаження...</p>}>
          <StoreProvider>{children}</StoreProvider>
        </Suspense>
      </body>
    </html>
  );
}
