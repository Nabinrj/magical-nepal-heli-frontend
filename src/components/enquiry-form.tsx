"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Info } from "lucide-react";

type FormState = "idle" | "preview";

export default function EnquiryForm() {
  const [formState, setFormState] = useState<FormState>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    // This frontend preview deliberately does not send or persist personal data.
    setFormState("preview");
    form.reset();
  }

  return (
    <div className="enquiry-card">
      <div className="enquiry-card-heading">
        <span className="eyebrow">START A CONVERSATION</span>
        <h3>Tell us what you have in mind.</h3>
        <p>Share a few details and the team can help clarify the experiences currently available.</p>
      </div>

      {formState === "preview" && (
        <div className="form-notice" role="status">
          <CheckCircle2 size={19} />
          <div>
            <strong>Form preview completed.</strong>
            <span>This website preview is not connected to a booking system. Nothing was sent or stored.</span>
          </div>
          <button type="button" className="notice-dismiss" onClick={() => setFormState("idle")} aria-label="Dismiss message">×</button>
        </div>
      )}

      <form className="enquiry-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            <span>Your name</span>
            <input name="name" autoComplete="name" placeholder="Full name" required maxLength={90} />
          </label>
          <label>
            <span>Email address</span>
            <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={160} />
          </label>
        </div>

        <div className="form-row">
          <label>
            <span>Phone number <small>Optional</small></span>
            <input name="phone" type="tel" autoComplete="tel" placeholder="Include country code" maxLength={32} />
          </label>
          <label>
            <span>Area of interest</span>
            <select name="interest" defaultValue="" required>
              <option value="" disabled>Select a region</option>
              <option value="Everest region">Everest region</option>
              <option value="Annapurna region">Annapurna region</option>
              <option value="Langtang region">Langtang region</option>
              <option value="Not sure yet">Not sure yet</option>
            </select>
          </label>
        </div>

        <label>
          <span>What would you like to know? <small>Optional</small></span>
          <textarea name="message" rows={4} maxLength={1200} placeholder="Tell us about your preferred dates, group size, or questions." />
        </label>

        <button className="button button-dark form-submit" type="submit">
          Review enquiry <ArrowUpRight size={17} />
        </button>
        <p className="form-privacy">
          <Info size={14} />
          Preview form only. Do not enter sensitive personal information until a secure, approved enquiry service is connected.
        </p>
      </form>
    </div>
  );
}
