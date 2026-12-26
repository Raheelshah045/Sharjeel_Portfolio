import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | Sharjeel Jamal",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="not-found-page">
      <span className="eyebrow">404 · Page not found</span>
      <h1>This page seems to be off the map.</h1>
      <p>The link may be outdated, or the page may have moved. Head back to the portfolio or explore the main sections.</p>
      <div className="not-found-actions">
        <Link className="button button-primary" href="/">Back to home ↗</Link>
        <Link href="/experience">Explore experience</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </main>
  );
}
