import { mailtoLink } from "@/utils/email";

interface Props {
  subject?: string;
  body?: string;
  label?: string;
}

export default function EmailButton({
  subject = "Pooja Enquiry",
  body = "Namaste,\n\nI would like to know more about your pooja services.\n\nThank you.",
  label = "Send Email",
}: Props) {
  return (
    <a href={mailtoLink(subject, body)} className="btn btn-outline">
      ✉️ {label}
    </a>
  );
}
