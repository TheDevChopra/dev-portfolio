import { SITE_URL, profile, faqs, education, credentials, experience } from "@/content/profile";

export const personId = `${SITE_URL}/#person`;

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        url: SITE_URL,
        jobTitle: profile.role,
        worksFor: experience.filter((r) => r.current).map((r) => ({ "@type": "Organization", name: r.company })),
        email: `mailto:${profile.email}`,
        homeLocation: { "@type": "Place", name: profile.location },
        alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.school })),
        award: credentials,
        description: profile.oneLiner,
        knowsAbout: profile.knowsAbout,
        sameAs: Object.values(profile.socials),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: profile.name,
        publisher: { "@id": personId },
      },
    ],
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
