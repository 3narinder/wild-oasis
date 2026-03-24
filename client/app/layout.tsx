import { ReactNode } from "react";
import "./globals.css";
import Navigate from "./components/Navigate";

export const metadata = {
  title: "the wild oasis",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Navigate />
        <main className="flex-1 mt-12 flex flex-col items-center justify-center">
          {children}
        </main>
        <footer className="text-sm text-center py-4">
          Copyright by The Wild Oasis
        </footer>
      </body>
    </html>
  );
}
