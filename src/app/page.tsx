import Hero from "@/components/home/Hero";
import PoojaCategories from "@/components/home/PoojaCategories";
import PopularPoojas from "@/components/home/PopularPoojas";
import Testimonials from "@/components/home/Testimonials";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import EmailButton from "@/components/common/EmailButton";
import WebsiteQR from "@/components/common/WebsiteQR";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PoojaCategories />
      <PopularPoojas />
      <Testimonials />
      <section className="section cta">
        <div className="container center">
          <h2>Planning an auspicious occasion?</h2>
          <p>Share your date and we will suggest the right muhurtham and ritual.</p>
          <div className="btn-row center-row">
            <WhatsAppButton />
            <EmailButton />
          </div>
          <WebsiteQR />
        </div>
      </section>
    </>
  );
}
