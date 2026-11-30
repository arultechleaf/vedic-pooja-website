import type { Metadata } from "next";
import { priest } from "@/data/priest";
import { siteConfig } from "@/config/siteConfig";
import LocalImage from "@/components/common/LocalImage";
import WhatsAppButton from "@/components/common/WhatsAppButton";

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
            <li>{priest.experienceYears}+ years of experience</li>
            <li>Languages: {priest.languages.join(", ")}</li>
            <li>Service areas: {siteConfig.serviceAreas.join(", ")}</li>
            <li>{siteConfig.workingHours}</li>
          </ul>
          <WhatsAppButton label="Talk to the Priest" />
        </div>
      </div>
    </section>
  );
}
