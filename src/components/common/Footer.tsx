import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { poojaCategories } from "@/data/poojaCategories";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>{siteConfig.name}</h3>
          <p>{siteConfig.description}</p>
        </div>
        <div>
          <h4>Categories</h4>
          <ul>
            {poojaCategories.map((c) => (
              <li key={c.slug}>
                <Link href={`/poojas/category/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>📞 <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a></li>
            <li>✉️ <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            <li>📍 <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteConfig.mapAddress || siteConfig.address)}`} target="_blank" rel="noreferrer">{siteConfig.address}</a></li>
            <li>🕉 {siteConfig.workingHours}</li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        <Link href="/privacy-policy">Privacy Policy</Link>
      </div>
    </footer>
  );
}
