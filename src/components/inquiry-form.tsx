"use client";

import { useState } from "react";
import { Send } from "lucide-react";

type InquiryFormProps = {
  heading?: string;
  intro?: string;
  subject?: string;
  compact?: boolean;
};

export default function InquiryForm({
  heading = "Send an enquiry",
  intro = "Tell us your travel dates and interests. Our team will reply with a tailored itinerary and a clear quotation.",
  subject = "Trip enquiry",
  compact = false,
}: InquiryFormProps) {
  const [sent, setSent] = useState(false);

  return (
    <div className="inquiry-card">
      <h3>{heading}</h3>
      <p>{intro}</p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
      >
        <input type="hidden" name="subject" value={subject} />
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="inq-name">Full name</label>
            <input id="inq-name" name="name" type="text" placeholder="Your name" required />
          </div>
          <div className="form-field">
            <label htmlFor="inq-email">Email</label>
            <input id="inq-email" name="email" type="email" placeholder="you@email.com" required />
          </div>
          <div className="form-field">
            <label htmlFor="inq-phone">Phone / WhatsApp</label>
            <input id="inq-phone" name="phone" type="tel" placeholder="+977 …" />
          </div>
          <div className="form-field">
            <label htmlFor="inq-country">Country</label>
            <input id="inq-country" name="country" type="text" placeholder="Your country" />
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
            <label htmlFor="inq-message">Tell us about your trip</label>
            <textarea id="inq-message" name="message" placeholder="Destinations, activities, budget, special requests…" />
          </div>
        </div>
        <button type="submit" className="form-submit">
          Send enquiry <Send size={15} />
        </button>
        {sent && (
          <p className="form-success" role="status">
            Thank you — your enquiry is ready. This preview has no live submission yet, so please
            also email {""}
            <a href="mailto:galaxyworldtravels@gmail.com">galaxyworldtravels@gmail.com</a> or message
            us on WhatsApp to confirm.
          </p>
        )}
        {!compact && !sent && (
          <p className="form-note">
            By sending an enquiry you agree to be contacted about your trip. No payment is taken.
          </p>
        )}
      </form>
    </div>
  );
}
