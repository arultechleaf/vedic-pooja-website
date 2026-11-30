import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import WhatsAppButton from "@/components/common/WhatsAppButton";

export default function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `linear-gradient(rgba(60,20,5,.65),rgba(60,20,5,.75)), url(${siteConfig.heroImage})` }}>
      <div className="container hero-inner">
        <p className="hero-om">ॐ</p>
        <h1>{siteConfig.tagline}</h1>
        <p className="hero-sub">{siteConfig.description}</p>
        <div className="btn-row">
          <Link href="/booking" className="btn btn-primary">Book a Pooja</Link>
          <WhatsAppButton />
        </div>
      </div>
    </section>
  );
}
