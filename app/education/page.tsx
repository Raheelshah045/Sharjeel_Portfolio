import type { Metadata } from "next";
import { SEOPage, BreadcrumbSchema } from "../components/SEOPage";

export const metadata: Metadata = {
  title: "Education & Certifications | Sharjeel Jamal",
  description: "View Sharjeel Jamal’s academic background and additional learning, including a BS Mechanical degree, Islamic Studies and DigiSkills training.",
  alternates: { canonical: "/education" },
  openGraph: { title: "Education & Certifications | Sharjeel Jamal", description: "Academic background and additional learning.", url: "/education", type: "website" },
};

export default function EducationPage() {
  return <>
    <BreadcrumbSchema name="Education" path="/education" />
    <SEOPage current="Education" eyebrow="Academic background" title="Education & Additional Learning" intro="Academic study and supplementary learning that form part of Sharjeel Jamal’s professional background.">
      <section className="seo-role-list">
        <article className="seo-role"><span className="eyebrow">2021 — December 2025 · Grade B-</span><h2>Bachelor’s Degree — BS Mechanical</h2><h3>Sindh Institute of Management & Technology (SIMT), Karachi</h3></article>
        <article className="seo-role"><span className="eyebrow">April 2023 — March 2025 · Grade B</span><h2>Master’s Degree — Islamic Studies</h2><h3>Tanzeemul Madaris Pakistan</h3></article>
      </section>
      <section className="seo-prose"><h2>Additional learning</h2><ul><li><strong>Graphic Design & Video Editing</strong> — DigiSkills, online.</li><li><strong>English Language Certificate</strong> — Suffa English Language Center, 2019.</li></ul></section>
      <p className="seo-footnote">Education details are reproduced from the current portfolio profile.</p>
    </SEOPage>
  </>;
}
