"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { travelPackages } from "@/data/platform";

type Props = { defaultTrip?: string };

export default function TripEnquiryForm({ defaultTrip = "" }: Props) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      {submitted && (
        <p className="form-notice" role="status">
          Preview only: the form passed browser validation, but your details have not been sent or stored.
          The approved company contact channel will be connected during backend development.
        </p>
      )}
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="enquiry-name">Your name *</label>
          <input id="enquiry-name" name="name" autoComplete="name" required placeholder="Full name" onChange={() => setSubmitted(false)} />
        </div>
        <div className="form-field">
          <label htmlFor="enquiry-email">Email address *</label>
          <input id="enquiry-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" onChange={() => setSubmitted(false)} />
        </div>
        <div className="form-field">
          <label htmlFor="enquiry-phone">Phone / WhatsApp</label>
          <input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" placeholder="Include country code" onChange={() => setSubmitted(false)} />
        </div>
        <div className="form-field">
          <label htmlFor="enquiry-trip">Journey you are interested in *</label>
          <select id="enquiry-trip" name="trip" defaultValue={defaultTrip} required onChange={() => setSubmitted(false)}>
            <option value="" disabled>Select a journey</option>
            {travelPackages.map((item) => <option key={item.slug} value={item.title}>{item.title}</option>)}
            <option value="Tailor-made journey">Tailor-made journey</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="enquiry-date">Preferred travel date</label>
          <input id="enquiry-date" name="travelDate" type="date" onChange={() => setSubmitted(false)} />
        </div>
        <div className="form-field">
          <label htmlFor="enquiry-guests">Number of travellers</label>
          <select id="enquiry-guests" name="travellers" defaultValue="2" onChange={() => setSubmitted(false)}>
            <option value="1">1 traveller</option>
            <option value="2">2 travellers</option>
            <option value="3-5">3–5 travellers</option>
            <option value="6-10">6–10 travellers</option>
            <option value="10+">More than 10</option>
          </select>
        </div>
        <div className="form-field form-field-full">
          <label htmlFor="enquiry-message">What would you like us to know? *</label>
          <textarea id="enquiry-message" name="message" required placeholder="Tell us about your interests, available dates, preferred pace, and any questions." onChange={() => setSubmitted(false)} />
        </div>
        <div className="form-field form-field-full">
          <button className="button button-dark" type="submit">Review enquiry details <span aria-hidden="true">↗</span></button>
        </div>
      </form>
      <p className="form-preview-note">
        Frontend preview only. Do not enter sensitive personal or payment information.
        No booking, payment, or reservation is created here.
      </p>
    </div>
  );
}
