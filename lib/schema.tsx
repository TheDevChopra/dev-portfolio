import { SITE_URL, profile, faqs, offers } from "@/content/profile";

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
        description: profile.oneLiner,
        knowsAbout: profile.knowsAbout,
        sameAs: Object.values(profile.socials),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: `${profile.name}: Growth Partner`,
        url: SITE_URL,
        founder: { "@id": personId },
        areaServed: "US",
        description: profile.shortBio,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Growth services",
          itemListElement: offers.map((o) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: o.name, description: o.summary },
          })),
        },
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
