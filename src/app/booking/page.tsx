import type { Metadata } from "next";
import { Suspense } from "react";
import BookingForm from "@/components/booking/BookingForm";

export const metadata: Metadata = { title: "Book a Pooja" };

export default function BookingPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Book a Pooja</h1>
        <p className="section-sub">Fill in the details and send your request via WhatsApp or email.</p>
        <Suspense fallback={<p>Loading form…</p>}>
          <BookingForm />
        </Suspense>
      </div>
    </section>
  );
}
