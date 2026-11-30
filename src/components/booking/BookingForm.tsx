"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { poojas } from "@/data/poojas";
import { poojaCategories } from "@/data/poojaCategories";
import type { BookingDetails } from "@/types/booking";
import { bookingWhatsappLink } from "@/utils/whatsapp";
import { bookingMailtoLink } from "@/utils/email";
import { todayISO } from "@/utils/formatDate";
import { useLang } from "@/i18n/LanguageProvider";
import type { UiKey } from "@/i18n/translations";
import BookingSummary from "./BookingSummary";

const empty: BookingDetails = { name: "", phone: "", email: "", poojaSlug: "", date: "", time: "", address: "", notes: "" };

// Values stay in English (they go into the message to the priest); labels are translated.
const TIME_OPTIONS: { value: string; key: UiKey }[] = [
  { value: "Early Morning (5–8 AM)", key: "earlyMorning" },
  { value: "Morning (8–11 AM)", key: "morning" },
  { value: "Afternoon (12–3 PM)", key: "afternoon" },
  { value: "Evening (4–7 PM)", key: "evening" },
];

export default function BookingForm() {
  const { t, tn } = useLang();
  const params = useSearchParams();
  const preset = params.get("pooja") ?? "";
  const [form, setForm] = useState<BookingDetails>({
    ...empty,
    poojaSlug: poojas.some((p) => p.slug === preset) ? preset : "",
  });
  const [error, setError] = useState<UiKey | "">("");

  const update = (key: keyof BookingDetails) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: e.target.value });

  const validate = (): boolean => {
    if (!form.name.trim() || !form.phone.trim() || !form.poojaSlug || !form.date || !form.address.trim()) {
      setError("errRequired");
      return false;
    }
    if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim())) {
      setError("errPhone");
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
          <label>{t("fullName")} *<input value={form.name} onChange={update("name")} required /></label>
          <label>{t("phoneWa")} *<input type="tel" value={form.phone} onChange={update("phone")} required /></label>
        </div>
        <label>{t("email")}<input type="email" value={form.email} onChange={update("email")} /></label>
        <label>
          {t("selectPooja")} *
          <select value={form.poojaSlug} onChange={update("poojaSlug")} required>
            <option value="">{t("choosePooja")}</option>
            {poojaCategories.map((c) => (
              <optgroup key={c.slug} label={tn(c.slug, c.name)}>
                {poojas.filter((p) => p.categorySlug === c.slug).map((p) => (
                  <option key={p.slug} value={p.slug}>{tn(p.slug, p.name)}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="form-row">
          <label>{t("prefDate")} *<input type="date" min={todayISO()} value={form.date} onChange={update("date")} required /></label>
          <label>
            {t("prefTime")}
            <select value={form.time} onChange={update("time")}>
              <option value="">{t("anyTime")}</option>
              {TIME_OPTIONS.map((o) => <option key={o.value} value={o.value}>{t(o.key)}</option>)}
            </select>
          </label>
        </div>
        <label>{t("venue")} *<textarea rows={3} value={form.address} onChange={update("address")} required /></label>
        <label>{t("notes")}<textarea rows={3} value={form.notes} onChange={update("notes")} /></label>
        {error && <p className="error">{t(error)}</p>}
        <div className="btn-row">
          <button type="submit" className="btn btn-whatsapp">💬 {t("sendWa")}</button>
          <button type="button" className="btn btn-outline" onClick={() => send("email")}>✉️ {t("sendViaEmail")}</button>
        </div>
      </form>
      <BookingSummary booking={form} />
    </div>
  );
}
