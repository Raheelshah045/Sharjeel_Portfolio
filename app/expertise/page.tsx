import type { Metadata } from "next";
import { SEOPage, BreadcrumbSchema } from "../components/SEOPage";

export const metadata: Metadata = {
  title: "IT Support Skills & Expertise | Sharjeel Jamal",
  description: "Review Sharjeel Jamal’s skills in enterprise IT support, product troubleshooting, field operations, networking, hardware diagnostics and office productivity.",
  alternates: { canonical: "/expertise" },
  openGraph: { title: "IT Support Skills & Expertise | Sharjeel Jamal", description: "Technical support, infrastructure, field operations and productivity skills.", url: "/expertise", type: "website" },
};

const groups = [
  { title: "Product & technical support", intro: "Keeping business-critical technology reliable and usable.", skills: ["Enterprise IT Support", "Product Support", "Troubleshooting", "System Configuration", "Cash Deposit Machines", "SNBC Devices", "QA & Testing", "Enterprise Solutions"] },
  { title: "Infrastructure & field operations", intro: "Hands-on support across devices, networks and infrastructure.", skills: ["LAN Networking", "CCTV Installation", "Hardware Diagnostics", "Software Installation", "Preventive Maintenance", "System Administration"] },
  { title: "Creative & communication", intro: "Turning information into clear, useful communication.", skills: ["Graphic Design", "Video Editing", "Documentary Production", "Voiceover Recording", "Content Writing", "Presentation Design"] },
  { title: "Office & productivity", intro: "Organising information and supporting everyday workflows.", skills: ["MS Word", "MS Excel", "MS PowerPoint", "Data Entry", "Data Management", "Customer Service"] },
];

export default function ExpertisePage() {
  return <>
    <BreadcrumbSchema name="Expertise" path="/expertise" />
    <SEOPage current="Expertise" eyebrow="Capabilities" title="IT Support Skills & Technical Expertise" intro="A practical mix of product support, troubleshooting, field operations, infrastructure and communication skills.">
      <section className="seo-skill-grid">
        {groups.map((group) => <article className="seo-skill" key={group.title}>
          <h2>{group.title}</h2><p>{group.intro}</p>
          <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </article>)}
      </section>
      <p className="seo-footnote">This list reflects the skills currently included in the portfolio; it is not a certification or proficiency ranking.</p>
    </SEOPage>
  </>;
}
