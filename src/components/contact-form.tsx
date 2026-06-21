"use client";

import { useState } from "react";
import { Send } from "lucide-react";

const fields = [
  { label: "Name", name: "name", type: "text", autoComplete: "name" },
  { label: "Email", name: "email", type: "email", autoComplete: "email" },
  { label: "Phone", name: "phone", type: "tel", autoComplete: "tel" },
  { label: "Subject", name: "subject", type: "text", autoComplete: "off" }
];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft sm:p-7"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="block text-sm font-bold text-ink">
            <span>{field.label}</span>
            <input
              required={field.name !== "phone"}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              className="mt-2 w-full rounded-md border border-ink/15 bg-chalk px-4 py-3 text-base font-medium text-ink outline-none transition placeholder:text-ink/45 focus:border-lagoon focus:bg-white"
              placeholder={field.label}
            />
          </label>
        ))}
      </div>
      <label className="mt-4 block text-sm font-bold text-ink">
        <span>Message</span>
        <textarea
          required
          name="message"
          rows={6}
          className="mt-2 w-full resize-y rounded-md border border-ink/15 bg-chalk px-4 py-3 text-base font-medium text-ink outline-none transition placeholder:text-ink/45 focus:border-lagoon focus:bg-white"
          placeholder="Tell us how you would like to connect."
        />
      </label>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-coral px-5 py-3 text-sm font-bold text-white transition hover:bg-[#cf5d43]"
        >
          <Send aria-hidden="true" size={18} />
          Send Message
        </button>
        {sent ? (
          <p className="text-sm font-bold text-leaf" role="status">
            Thank you. This demo form is ready for a future email or CRM integration.
          </p>
        ) : null}
      </div>
    </form>
  );
}
