import type { Metadata } from "next";
import Link from "next/link";
import { SEOPage, BreadcrumbSchema } from "../components/SEOPage";

export const metadata: Metadata = {
  title: "Contact Sharjeel Jamal | IT Product Support",
  description: "Contact Sharjeel Jamal in Karachi, Pakistan, for professional opportunities, collaboration and conversations about IT product support and technical operations.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Sharjeel Jamal", description: "Get in touch about professional opportunities and technical support.", url: "/contact", type: "website" },
};

export default function ContactPage() {
  return <>
    <BreadcrumbSchema name="Contact" path="/contact" />
    <SEOPage current="Contact" eyebrow="Start a conversation" title="Contact Sharjeel Jamal" intro="For professional opportunities, collaboration or a conversation about technology and support, feel free to reach out.">
      <section className="seo-contact-grid">
        <article><span className="eyebrow">Email</span><h2>Let’s connect professionally.</h2><p>The most direct way to reach me is by email.</p><a className="seo-contact-link" href="mailto:sharjeelshah0342@gmail.com">sharjeelshah0342@gmail.com ↗</a></article>
        <article><span className="eyebrow">Professional network</span><h2>Connect on LinkedIn</h2><p>View my professional profile and connect.</p><a className="seo-contact-link" href="https://www.linkedin.com/in/sharjeel-jamal-020a4a221/" target="_blank" rel="noopener noreferrer">LinkedIn profile ↗</a><p><a className="seo-contact-link" href="https://wa.me/923162415960" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></p></article>
        <article><span className="eyebrow">Social profiles</span><h2>Find me online</h2><p>More ways to follow and connect.</p><a className="seo-contact-link" href="https://www.instagram.com/sharjeel034" target="_blank" rel="noopener noreferrer">Instagram ↗</a><p><a className="seo-contact-link" href="https://www.facebook.com/sharjeel.shah.174303" target="_blank" rel="noopener noreferrer">Facebook ↗</a></p><Link className="seo-contact-link" href="/experience">View professional experience ↗</Link></article>
      </section>
    </SEOPage>
  </>;
}
