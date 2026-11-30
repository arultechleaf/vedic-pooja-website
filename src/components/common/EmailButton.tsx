import { mailtoLink } from "@/utils/email";
import { T } from "@/i18n/LanguageProvider";

interface Props {
  subject?: string;
  body?: string;
  label?: React.ReactNode;
}

export default function EmailButton({
  subject = "Pooja Enquiry",
  body = "Namaste,\n\nI would like to know more about your pooja services.\n\nThank you.",
  label,
}: Props) {
  return (
    <a href={mailtoLink(subject, body)} className="btn btn-outline">
      ✉️ {label ?? <T k="sendEmail" />}
    </a>
  );
}
