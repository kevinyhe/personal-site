import { elsewhere } from "@/components/siteContent";

export const SITE_URL = "https://kevinyhe.com";
export const SITE_NAME = "Kevin He";
export const SITE_DESCRIPTION =
  "Toronto engineer writing software for things that move. Co-founder and CTO of The Actually Company. Computer engineering at the University of Toronto.";

export const INDEXED_PATHS = ["/", "/info", "/work", "/contact"];

export const PROTOTYPE_PATHS = [
  "/b",
  "/crt",
  "/e/",
  "/f/",
  "/i/",
  "/k/",
  "/t/",
  "/tools/",
  "/v",
  "/valley",
];

export const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  jobTitle: "Co-founder and CTO",
  worksFor: {
    "@type": "Organization",
    name: "The Actually Company",
    url: "https://theactually.company",
  },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "University of Toronto",
  },
  homeLocation: { "@type": "Place", name: "Toronto, Canada" },
  sameAs: elsewhere.map((link) => link.href),
};
