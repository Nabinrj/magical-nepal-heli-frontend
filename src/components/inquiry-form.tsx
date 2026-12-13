"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { company } from "@/data/gw";

type InquiryFormProps = {
  heading?: string;
  intro?: string;
  subject?: string;
  compact?: boolean;
};

export default function InquiryForm({
  heading = "Send an enquiry",
  intro = "Tell us your travel dates and interests. We will help you review the next steps.",
  subject = "Trip enquiry",
  compact = false,
}: InquiryFormProps) {
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = [
      `Name: ${data.get("name") ?? ""}`,
      `Email: ${data.get("email") ?? ""}`,
      `Phone / WhatsApp: ${data.get("phone") ?? ""}`,
      `Country: ${data.get("country") ?? ""}`,
      `Preferred date: ${data.get("date") ?? ""}`,
      `Travellers: ${data.get("travellers") ?? ""}`,
      "",
      "Trip details:",
      `${data.get("message") ?? ""}`,
    ].join("\n");
    const emailSubject = String(data.get("subject") || subject);
    const mailto = `mailto:${company.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setPrepared(true);
  }

  return (
    <div className="inquiry-card">
      <h3>{heading}</h3>
      <p>{intro}</p>
      <form onSubmit={handleSubmit}>
        <input type="hidden" name="subject" value={subject} />
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="inq-name">Full name *</label>
            <input id="inq-name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
          </div>
          <div className="form-field">
            <label htmlFor="inq-email">Email *</label>
            <input id="inq-email" name="email" type="email" autoComplete="email" placeholder="you@email.com" required />
          </div>
          <div className="form-field">
            <label htmlFor="inq-phone">Phone / WhatsApp</label>
            <input id="inq-phone" name="phone" type="tel" autoComplete="tel" placeholder="+977 …" />
          </div>
          <div className="form-field">
            <label htmlFor="inq-country">Country</label>
            <input id="inq-country" name="country" type="text" autoComplete="country-name" placeholder="Your country" />
          </div>
          <div className="form-field">
            <label htmlFor="inq-date">Preferred date</label>
            <input id="inq-date" name="date" type="date" />
          </div>
          <div className="form-field">
            <label htmlFor="inq-travellers">Travellers</label>
            <select id="inq-travellers" name="travellers" defaultValue="2">
              <option value="1">1 traveller</option>
              <option value="2">2 travellers</option>
              <option value="3-5">3–5 travellers</option>
              <option value="6-10">6–10 travellers</option>
              <option value="10+">10+ travellers</option>
            </select>
          </div>
          <div className="form-field is-wide">
            <label htmlFor="inq-message">Tell us about your trip *</label>
            <textarea id="inq-message" name="message" placeholder="Destinations, activities, approximate budget and any special requests…" required />
          </div>
        </div>
        <button type="submit" className="form-submit">
          Prepare email enquiry <Mail size={15} />
        </button>
        {prepared && (
          <p className="form-success" role="status">
            Your email app should open with these details filled in. Review the message and press
            Send there. This website does not receive or store the enquiry.
          </p>
        )}
        {!compact && !prepared && (
          <p className="form-note">
            Submitting opens your email app. Nothing is sent from or stored by this website.
          </p>
        )}
      </form>
    </div>
  );
}
