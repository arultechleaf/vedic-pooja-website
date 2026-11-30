import { whatsappLink } from "@/utils/whatsapp";
import { T } from "@/i18n/LanguageProvider";

interface Props {
  message?: string;
  label?: React.ReactNode;
  floating?: boolean;
}

export default function WhatsAppButton({
  message = "Namaste 🙏 I would like to know more about your pooja services.",
  label,
  floating = false,
}: Props) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={floating ? "wa-float" : "btn btn-whatsapp"}
      aria-label="WhatsApp"
    >
      {floating ? "💬" : <>💬 {label ?? <T k="chatWhatsApp" />}</>}
    </a>
  );
}
