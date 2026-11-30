import { whatsappLink } from "@/utils/whatsapp";

interface Props {
  message?: string;
  label?: string;
  floating?: boolean;
}

export default function WhatsAppButton({
  message = "Namaste 🙏 I would like to know more about your pooja services.",
  label = "Chat on WhatsApp",
  floating = false,
}: Props) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={floating ? "wa-float" : "btn btn-whatsapp"}
      aria-label={label}
    >
      {floating ? "💬" : `💬 ${label}`}
    </a>
  );
}
