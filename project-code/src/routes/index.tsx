import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

const SITE_URL = "https://engr-m-ahsanmubarak.vercel.app";
const OG_IMAGE = "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0e220a65-77f5-4548-a9fc-2c26b1fb625d/id-preview-10ef303a--09abfc8a-5af4-4548-8750-06b8f2ca5442.lovable.app-1783929907864.png";
const TITLE = "Engr. M. Ahsan Mubarak — Mechanical Engineer Portfolio";
const DESCRIPTION = "Portfolio of Engr. M. Ahsan Mubarak — Mechanical Engineer with 6+ years in QC, production, site engineering, and project management.";

export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: SITE_URL + "/" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Engr. M. Ahsan Mubarak",
          jobTitle: "Mechanical Engineer",
          description: DESCRIPTION,
          url: SITE_URL + "/",
          image: OG_IMAGE,
          sameAs: [
            "https://www.linkedin.com/in/ahsan-mubarak",
            "https://www.instagram.com/Ahsanmuhammad1",
            "https://www.facebook.com/ahsan.khan",
          ],
          alumniOf: [
            { "@type": "CollegeOrUniversity", name: "UET Peshawar" },
            { "@type": "CollegeOrUniversity", name: "Edwardes College, Peshawar" },
            { "@type": "EducationalOrganization", name: "Cadet College Warsak, Peshawar" },
          ],
          knowsAbout: [
            "Mechanical Engineering",
            "Quality Control",
            "Project Management",
            "Primavera P6",
            "Power BI",
            "AutoCAD",
          ],
        }),
      },
    ],
  }),
});
