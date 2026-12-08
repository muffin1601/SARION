import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { BreadcrumbNav } from "@/components/marketing/breadcrumb-nav";
import { ResumeActions, ResumePreview } from "@/components/portfolio/resume-preview";
import styles from "@/components/portfolio/resume-preview.module.css";
import { JsonLd } from "@/components/seo/json-ld";
import { LINKS, PROFILE, RESUME } from "@/content/portfolio/profile";
import { publicAssetExists } from "@/lib/portfolio/assets";
import { breadcrumbSchema } from "@/lib/seo/schema";

const TITLE = "Resume — Software Development Engineer";
const DESCRIPTION =
  "Resume of Sana Arif, Software Development Engineer: enterprise ERP and CRM, multi-tenant SaaS and AI applications. Preview online or download the PDF.";

const OG_IMAGE = {
  url: "/portfolio/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Sana Arif — Software Development Engineer",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/portfolio/resume" },
  openGraph: {
    title: `${TITLE} | Sana Arif`,
    description: DESCRIPTION,
    url: "/portfolio/resume",
    type: "profile",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Sana Arif`,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const TRAIL = [
  { name: "Portfolio", path: "/portfolio" },
  { name: "Resume", path: "/portfolio/resume" },
];

export default function ResumePage() {
  const available = publicAssetExists(RESUME.path);
  return (
    <>
      <JsonLd id="resume-breadcrumb" data={breadcrumbSchema(TRAIL)} />
      <div className={`mContainer ${styles.page}`}>
        <div className={styles.head}>
          <div>
            <BreadcrumbNav trail={TRAIL} />
            <h1 className={styles.title}>Resume</h1>
            <p className={styles.lede}>
              {PROFILE.name} · {PROFILE.designation} · {PROFILE.location}
            </p>
            {available && <p className={styles.updated}>PDF updated {RESUME.updated}</p>}
          </div>
          <ResumeActions available={available} />
        </div>

        <ResumePreview />

        <div className={styles.back}>
          <Link href="/portfolio" className="mBtn mBtnGhost">
            <ArrowLeft size={16} aria-hidden /> Back to portfolio
          </Link>
          <a href={LINKS.email} className="mBtn mBtnGhost">
            {PROFILE.email}
          </a>
        </div>
      </div>
    </>
  );
}
