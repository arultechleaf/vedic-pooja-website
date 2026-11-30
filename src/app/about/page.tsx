import type { Metadata } from "next";
import { priest } from "@/data/priest";
import { siteConfig } from "@/config/siteConfig";
import LocalImage from "@/components/common/LocalImage";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { T } from "@/i18n/LanguageProvider";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container details">
        <LocalImage src={priest.image} alt={priest.name} className="details-img" />
        <div>
          <span className="tag">{priest.title}</span>
          <h1>{priest.name}</h1>
          {priest.bio.map((p) => <p key={p}>{p}</p>)}
          <ul className="check-list">
            <li><T k="yearsExp" vars={{ n: priest.experienceYears }} /></li>
            <li><T k="languages" />: {priest.languages.join(", ")}</li>
            <li><T k="serviceAreas" />: {siteConfig.serviceAreas.join(", ")}</li>
            <li>{siteConfig.workingHours}</li>
          </ul>
          <WhatsAppButton label={<T k="talkPriest" />} />
        </div>
      </div>
    </section>
  );
}
