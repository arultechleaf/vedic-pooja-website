import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">What Families Say</h2>
        <div className="grid grid-3">
          {testimonials.map((t) => (
            <blockquote key={t.name} className="card testimonial">
              <p>“{t.message}”</p>
              <footer>
                <strong>{t.name}</strong>, {t.location}
                <span className="tag">{t.pooja}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
