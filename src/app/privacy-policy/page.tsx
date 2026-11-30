import type { Metadata } from "next";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <section className="section">
      <div className="container narrow prose">
        <h1>Privacy Policy</h1>
        <p>This website does not have a database and does not store your personal information on any server.</p>
        <h3>Booking information</h3>
        <p>
          When you submit the booking form, your details are placed into a WhatsApp message or email draft on your own device.
          Nothing is sent until you press send in WhatsApp or your email app. The information is then used only to
          schedule and perform the requested pooja.
        </p>
        <h3>Third-party apps</h3>
        <p>Messages sent through WhatsApp or email are subject to the privacy policies of those services.</p>
        <h3>Contact</h3>
        <p>For any questions, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>
      </div>
    </section>
  );
}
