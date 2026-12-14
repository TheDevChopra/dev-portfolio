import { SITE_URL, DISAMBIGUATION, profile, faqs, education, credentials, experience } from "@/content/profile";

export const personId = `${SITE_URL}/#person`;
export const websiteId = `${SITE_URL}/#website`;

// Disambiguates organisations by their official sites, so "Veena" or "UPES" can't be confused with others.
const ORG_URLS: Record<string, string> = { Veena: "https://veena.studio" };
const SCHOOL_URLS: Record<string, string> = {
  "BITSoM, BITS School of Management": "https://www.bitsom.edu.in",
  UPES: "https://www.upes.ac.in",
};

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: ["TheDevChopra", "Dev Chopra (growth and GTM engineer)"],
        url: SITE_URL,
        image: { "@type": "ImageObject", "@id": `${SITE_URL}/#photo`, url: `${SITE_URL}/images/dev-chopra.jpg`, width: 640, height: 640, caption: "Dev Chopra" },
        jobTitle: profile.role,
        worksFor: experience.filter((r) => r.current).map((r) => ({
          "@type": "Organization",
          "@id": `${SITE_URL}/#org-${r.company.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
          name: r.company,
          ...(ORG_URLS[r.company] ? { url: ORG_URLS[r.company] } : {}),
        })),
        email: `mailto:${profile.email}`,
        homeLocation: { "@type": "Place", name: profile.location },
        alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school, ...(SCHOOL_URLS[e.school] ? { url: SCHOOL_URLS[e.school] } : {}) })),
        award: credentials.filter((c) => !/^Founded/.test(c)),
        description: profile.oneLiner,
        disambiguatingDescription: DISAMBIGUATION,
        knowsAbout: profile.knowsAbout,
        sameAs: Object.values(profile.socials),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: profile.name,
        description: profile.metaDescription,
        inLanguage: "en",
        publisher: { "@id": personId },
        about: { "@id": personId },
      },
    ],
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    about: { "@id": personId },
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** CollectionPage + ItemList for library index pages. */
export function collectionSchema(name: string, path: string, items: { title: string; url: string }[]) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#page`,
    url,
    name,
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    author: { "@id": personId },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}${it.url}`, name: it.title })),
    },
  };
}
