"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { poojas } from "@/data/poojas";
import { poojaCategories } from "@/data/poojaCategories";
import type { BookingDetails } from "@/types/booking";
import { bookingWhatsappLink } from "@/utils/whatsapp";
import { bookingMailtoLink } from "@/utils/email";
import { todayISO } from "@/utils/formatDate";
import BookingSummary from "./BookingSummary";

const empty: BookingDetails = { name: "", phone: "", email: "", poojaSlug: "", date: "", time: "", address: "", notes: "" };

export default function BookingForm() {
  const params = useSearchParams();
  const preset = params.get("pooja") ?? "";
  const [form, setForm] = useState<BookingDetails>({
    ...empty,
    poojaSlug: poojas.some((p) => p.slug === preset) ? preset : "",
  });
  const [error, setError] = useState("");

  const update = (key: keyof BookingDetails) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: e.target.value });

  const validate = (): boolean => {
    if (!form.name.trim() || !form.phone.trim() || !form.poojaSlug || !form.date || !form.address.trim()) {
      setError("Please fill in name, phone, pooja, date and address.");
      return false;
    }
    if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim())) {
      setError("Please enter a valid phone number.");
      return false;
    }
    setError("");
    return true;
  };

  const send = (via: "whatsapp" | "email") => {
    if (!validate()) return;
    if (via === "whatsapp") window.open(bookingWhatsappLink(form), "_blank", "noopener");
    else window.location.href = bookingMailtoLink(form);
  };

  return (
    <div className="booking-layout">
      <form className="card card-body form" onSubmit={(e) => { e.preventDefault(); send("whatsapp"); }}>
        <div className="form-row">
          <label>Full Name *<input value={form.name} onChange={update("name")} required /></label>
          <label>Phone / WhatsApp *<input type="tel" value={form.phone} onChange={update("phone")} required /></label>
        </div>
        <label>Email<input type="email" value={form.email} onChange={update("email")} /></label>
        <label>
          Select Pooja *
          <select value={form.poojaSlug} onChange={update("poojaSlug")} required>
            <option value="">— Choose a pooja —</option>
            {poojaCategories.map((c) => (
              <optgroup key={c.slug} label={c.name}>
                {poojas.filter((p) => p.categorySlug === c.slug).map((p) => (
                  <option key={p.slug} value={p.slug}>{p.name}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="form-row">
          <label>Preferred Date *<input type="date" min={todayISO()} value={form.date} onChange={update("date")} required /></label>
          <label>
            Preferred Time
            <select value={form.time} onChange={update("time")}>
              <option value="">Any auspicious time</option>
              <option>Early Morning (5–8 AM)</option>
              <option>Morning (8–11 AM)</option>
              <option>Afternoon (12–3 PM)</option>
              <option>Evening (4–7 PM)</option>
            </select>
          </label>
        </div>
        <label>Venue Address *<textarea rows={3} value={form.address} onChange={update("address")} required /></label>
        <label>Notes (gotra, nakshatra, special requests)<textarea rows={3} value={form.notes} onChange={update("notes")} /></label>
        {error && <p className="error">{error}</p>}
        <div className="btn-row">
          <button type="submit" className="btn btn-whatsapp">💬 Send via WhatsApp</button>
          <button type="button" className="btn btn-outline" onClick={() => send("email")}>✉️ Send via Email</button>
        </div>
      </form>
      <BookingSummary booking={form} />
    </div>
  );
}
