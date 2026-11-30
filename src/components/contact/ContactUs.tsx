import "./ContactUs.css";
import { siteConfig } from "@/config/siteConfig";
import { whatsappLink } from "@/utils/whatsapp";
import { mailtoLink } from "@/utils/email";
import { T } from "@/i18n/LanguageProvider";

export default function ContactUs() {
  const tel = siteConfig.phone.replace(/\s/g, "");
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteConfig.mapAddress || siteConfig.address)}`;
  return (
    <section className="contact">
      <div className="contact-wrap">
        <h2><T k="contactUs" /></h2>
        <p className="contact-sub"><T k="contactSub" /></p>
        <div className="contact-grid">
          <a className="contact-card contact-click" href={`tel:${tel}`}>
            <span className="contact-icon" aria-hidden="true">📞</span>
            <div><span className="contact-label"><T k="phone" /> · <T k="tapCall" /></span><span className="contact-value">{siteConfig.phone}</span></div>
          </a>
          <a className="contact-card contact-click" href={`mailto:${siteConfig.email}`}>
            <span className="contact-icon" aria-hidden="true">✉️</span>
            <div><span className="contact-label"><T k="email" /> · <T k="tapEmail" /></span><span className="contact-value">{siteConfig.email}</span></div>
          </a>
          <a className="contact-card contact-click" href={directionsUrl} target="_blank" rel="noreferrer">
            <span className="contact-icon" aria-hidden="true">📍</span>
            <div><span className="contact-label"><T k="location" /> · <T k="directions" /></span><span className="contact-value">{siteConfig.address}</span></div>
          </a>
          <div className="contact-card">
            <span className="contact-icon" aria-hidden="true">🗺️</span>
            <div><span className="contact-label"><T k="serviceAreas" /></span><span className="contact-value">{siteConfig.serviceAreas.join(", ")}</span></div>
          </div>
          <div className="contact-card">
            <span className="contact-icon" aria-hidden="true">🕔</span>
            <div><span className="contact-label"><T k="hours" /></span><span className="contact-value">{siteConfig.workingHours}</span></div>
          </div>
        </div>
        <div className="contact-actions">
          <a className="contact-btn contact-wa" href={whatsappLink("Namaste 🙏 I would like to book a pooja.")} target="_blank" rel="noreferrer"><T k="chatWhatsApp" /></a>
          <a className="contact-btn contact-mail" href={mailtoLink("Pooja Enquiry", "Namaste,\n\nI would like to book a pooja.\n\nThank you.")}><T k="sendEmail" /></a>
        </div>
      </div>
    </section>
  );
}
