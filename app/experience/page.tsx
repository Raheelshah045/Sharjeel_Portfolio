import type { Metadata } from "next";
import { SEOPage, BreadcrumbSchema } from "../components/SEOPage";

export const metadata: Metadata = {
  title: "Work Experience | Sharjeel Jamal",
  description: "Explore Sharjeel Jamal’s professional experience in IT product support, support engineering and field operations at PsychPlus, Wavetec and Razi Sons.",
  alternates: { canonical: "/experience" },
  openGraph: { title: "Work Experience | Sharjeel Jamal", description: "Career history across product support, enterprise technology and field operations.", url: "/experience", type: "website" },
};

const roles = [
  { company: "PsychPlus", role: "IT Product Support Specialist", period: "December 2026 — Present", place: "Karachi, Pakistan", detail: "The portfolio identifies this as the current IT Product Support Specialist role. The focus is product support and helping teams use technology in day-to-day operations.", skills: ["IT product support", "Issue resolution", "IT operations"] },
  { company: "Wavetec", role: "Team Lead Support Engineer", period: "January 2024 — December 2026", place: "Pakistan · On-site", detail: "Progressed into a Team Lead Support Engineer role after working in field operations. The portfolio describes the role as technical support and support engineering leadership in enterprise technology environments.", skills: ["Support engineering", "Technical support", "Team coordination"] },
  { company: "Wavetec", role: "Field Operations Engineer", period: "June 2022 — January 2024", place: "Karachi, Pakistan · On-site", detail: "Worked in field operations and on-site technical support for deployed technology and customer environments.", skills: ["Field operations", "On-site support", "Troubleshooting"] },
  { company: "Razi Sons Pvt Ltd", role: "IT Assistant", period: "May 2021 — May 2022", place: "Karachi, Pakistan · On-site", detail: "Earlier IT Assistant experience supporting everyday business technology needs.", skills: ["IT support", "Systems", "User assistance"] },
];

export default function ExperiencePage() {
  return <>
    <BreadcrumbSchema name="Experience" path="/experience" />
    <SEOPage current="Experience" eyebrow="Career history" title="IT Support & Technical Operations Experience" intro="A career spanning IT assistance, field engineering, support engineering leadership and product support.">
      <section className="seo-role-list" aria-label="Professional experience">
        {roles.map((role) => <article className="seo-role" key={role.company + role.role}>
          <span className="eyebrow">{role.period}</span>
          <h2>{role.role}</h2>
          <h3>{role.company} · {role.place}</h3>
          <p>{role.detail}</p>
          <ul>{role.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </article>)}
      </section>
      <p className="seo-footnote">Role descriptions reflect the professional information currently published in this portfolio.</p>
    </SEOPage>
  </>;
}
