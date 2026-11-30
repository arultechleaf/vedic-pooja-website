import type { Metadata } from "next";
import { Suspense } from "react";
import BookingForm from "@/components/booking/BookingForm";
import { T } from "@/i18n/LanguageProvider";

export const metadata: Metadata = { title: "Book a Pooja" };

export default function BookingPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title"><T k="bookPooja" /></h1>
        <p className="section-sub"><T k="bookSub" /></p>
        <Suspense fallback={<p>…</p>}>
          <BookingForm />
        </Suspense>
      </div>
    </section>
  );
}
