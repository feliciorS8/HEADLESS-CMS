import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const lessons = [
  { href: "/test-rsc", label: "01 · RSC" },
  { href: "/test-client", label: "02 · Client" },
  { href: "/bundle", label: "03 · Bundle" },
  { href: "/test-hooks", label: "04 · Hooks" },
  { href: "/interleaving", label: "05 · Interleaving" },
];

export const metadata: Metadata = {
  title: "RSC Lab — Praktikum React Server Components",
  description:
    "Laboratorium interaktif untuk mengamati runtime, streaming, bundle, Hooks, dan komposisi React Server Components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <div className="app-shell">
          <header className="topbar">
            <Link aria-label="RSC Lab, beranda" className="brand" href="/">
              <span className="brand-mark">R</span>
              <span>
                <strong>RSC LAB</strong>
                <small>Praktikum 01 · Next.js App Router</small>
              </span>
            </Link>
            <nav aria-label="Navigasi praktikum" className="topnav">
              {lessons.map((lesson) => (
                <Link href={lesson.href} key={lesson.href}>
                  {lesson.label}
                </Link>
              ))}
            </nav>
          </header>
          {children}
          <footer className="site-footer">
            <span>LAB / 01</span>
            <span>Server-rendered by design. Interactive by composition.</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
