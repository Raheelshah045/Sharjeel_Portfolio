import type { Metadata } from "next";
import { SEOPage, BreadcrumbSchema } from "../components/SEOPage";

export const metadata: Metadata = {
  title: "About Sharjeel Jamal | IT Product Support Professional",
  description: "Learn about Sharjeel Jamal, a Karachi-based IT product support professional with experience across enterprise technology, field engineering and technical operations.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Sharjeel Jamal", description: "Professional background, approach to support and career focus.", url: "/about", type: "profile" },
};

export default function AboutPage() {
  return <>
    <BreadcrumbSchema name="About" path="/about" />
    <SEOPage current="About" eyebrow="Profile · Approach · Background" title="About Sharjeel Jamal" intro="An IT product support professional focused on helping people and organisations get dependable results from the technology they use.">
      <section className="seo-prose">
        <h2>Support starts with understanding.</h2>
        <p>My work sits at the intersection of technology, operations and the people who rely on business systems every day. I approach support by understanding the issue, identifying practical next steps and communicating clearly throughout the process.</p>
        <p>My professional experience includes IT product support, support engineering and field operations. These roles have given me exposure to both day-to-day user needs and the technical environments behind deployed products.</p>
        <h2>How I approach technical support</h2>
        <ul><li><strong>Understand:</strong> gather the context needed to identify the actual problem.</li><li><strong>Resolve:</strong> work through troubleshooting in a clear, structured way.</li><li><strong>Improve:</strong> share useful findings and help make future support more effective.</li></ul>
        <h2>Professional focus</h2>
        <p>My areas of interest include enterprise IT support, product operations, technical troubleshooting, device support, field operations and customer communication.</p>
        <p>Based in Karachi, Pakistan, I welcome conversations about IT support, product support and technical operations opportunities.</p>
      </section>
    </SEOPage>
  </>;
}
