import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/expertise", label: "Expertise" },
  { href: "/education", label: "Education" },
  { href: "/contact", label: "Contact" },
];

export function SEOPage({
  eyebrow,
  title,
  intro,
  children,
  current,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
  current: string;
}) {
  const crumbs = [{ name: "Home", href: "/" }, { name: current, href: `/${current.toLowerCase()}` }];
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="seo-header">
        <Link className="brand" href="/" aria-label="Sharjeel Jamal home">
          <Image className="brand-logo" src="/icon.svg" alt="Sharjeel Jamal logo" width={38} height={38} />
          <span className="brand-name">Sharjeel Jamal<span className="brand-dot">.</span></span>
        </Link>
        <nav className="seo-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} aria-current={item.label === current ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `https://sharjeeljamal.vercel.app/${current.toLowerCase()}/#webpage`,
            name: title,
            description: intro,
            url: `https://sharjeeljamal.vercel.app/${current.toLowerCase()}/`,
            inLanguage: "en-PK",
            isPartOf: { "@id": "https://sharjeeljamal.vercel.app/#website" },
            about: { "@id": "https://sharjeeljamal.vercel.app/#person" },
            breadcrumb: { "@id": `https://sharjeeljamal.vercel.app/${current.toLowerCase()}/#breadcrumb` },
          }),
        }}
      />
      <main id="main" className="seo-main">
        <div className="seo-hero">
          <div className="seo-wrap">
            <nav className="seo-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><span>{current}</span>
            </nav>
            <span className="eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            <p className="seo-intro">{intro}</p>
          </div>
        </div>
        <div className="seo-content seo-wrap">{children}</div>
        <section className="seo-next seo-wrap" aria-label="Explore more">
          <p>Explore more of Sharjeel’s professional background.</p>
          <div>{navigation.filter((item) => item.label !== current && item.label !== "Home").map((item) => (
            <Link key={item.href} href={item.href}>{item.label} <span aria-hidden="true">↗</span></Link>
          ))}</div>
        </section>
      </main>
      <footer className="site-footer">
        <Link className="footer-brand" href="/" aria-label="Sharjeel Jamal home"><Image src="/icon.svg" alt="Sharjeel Jamal logo" width={34} height={34} /></Link>
        <p>© {new Date().getFullYear()} Sharjeel Jamal. Built with care.</p>
        <Link className="back-top" href="/">Back to home</Link>
      </footer>
    </>
  );
}

export function BreadcrumbSchema({ name, path }: { name: string; path: string }) {
  const site = "https://sharjeeljamal.vercel.app";
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "@id": site + path + "#breadcrumb",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site },
            { "@type": "ListItem", position: 2, name, item: site + path },
          ],
        }),
      }}
    />
  );
}
