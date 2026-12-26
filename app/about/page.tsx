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
        <p>I’m an IT product support professional based in Karachi, Pakistan. My career has moved through IT assistance, field operations, support engineering and product support — giving me experience with technology both at the user level and in deployed environments.</p>
        <p>At Wavetec, my roles included Field Operations Engineer and Team Lead Support Engineer. My current portfolio also lists IT Product Support Specialist at PsychPlus. Earlier, I worked as an IT Assistant at Razi Sons Pvt Ltd.</p>
        <p>I’m interested in work where reliable technology, clear communication and practical problem-solving meet. I value support that helps people get back to work, not just close a ticket.</p>
        <h2>How I approach technical support</h2>
        <ul><li><strong>Understand:</strong> gather the context needed to identify the actual problem.</li><li><strong>Resolve:</strong> work through troubleshooting in a clear, structured way.</li><li><strong>Improve:</strong> share useful findings and help make future support more effective.</li></ul>
        <h2>Professional focus</h2>
        <p>My listed areas of expertise include enterprise IT support, product support, troubleshooting, system configuration, cash deposit machines, SNBC devices, LAN networking, CCTV installation, hardware diagnostics and preventive maintenance. I also bring communication and office-productivity skills to support everyday work.</p>
        <p>Explore my <a href="/experience">professional experience</a>, <a href="/expertise">skills and expertise</a>, and <a href="/education">education</a>. For professional opportunities, visit the <a href="/contact">contact page</a>.</p>
      </section>
    </SEOPage>
  </>;
}
