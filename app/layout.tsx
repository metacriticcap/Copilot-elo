import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Copilot Elo — Which Microsoft Copilot is the best?",
  description:
    "There are 78 things called Microsoft Copilot. Vote to find the best one.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-[var(--border)] bg-[var(--card)]">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold tracking-tight">
              Copilot Elo
            </Link>
            <nav className="flex gap-6 text-sm font-medium">
              <Link
                href="/"
                className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              >
                Vote
              </Link>
              <Link
                href="/leaderboard"
                className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              >
                Leaderboard
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[var(--border)] py-6 text-center text-xs text-[var(--muted)]">
          <p>
            Inspired by{" "}
            <a
              href="https://teybannerman.com/strategy/2026/03/31/how-many-microsoft-copilot-are-there.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[var(--foreground)]"
            >
              Tey Bannerman&apos;s research
            </a>
            . There are at least 78 things called Microsoft Copilot.
          </p>
        </footer>
      </body>
    </html>
  );
}
