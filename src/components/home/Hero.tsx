import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { T } from "@/i18n/LanguageProvider";

export default function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `linear-gradient(rgba(60,20,5,.65),rgba(60,20,5,.75)), url(${siteConfig.heroImage})` }}>
      <div className="container hero-inner">
        <p className="hero-om">ॐ</p>
        <h1><T k="tagline" /></h1>
        <p className="hero-sub"><T k="heroSub" /></p>
        <div className="btn-row">
          <Link href="/booking" className="btn btn-primary"><T k="bookPooja" /></Link>
          <WhatsAppButton />
        </div>
      </div>
    </section>
  );
}
