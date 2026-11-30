import type { Metadata } from "next";
import ContactUs from "@/components/contact/ContactUs";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return <ContactUs />;
}
