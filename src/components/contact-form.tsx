"use client";

import { Send } from "lucide-react";
import { useState } from "react";

import type { SiteCopy } from "@/data/site";

type ContactFormProps = {
  copy: SiteCopy["contact"];
};

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  company: "",
  message: "",
};

export function ContactForm({ copy }: ContactFormProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError(copy.form.required);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError(copy.form.emailInvalid);
      return;
    }

    if (form.message.trim().length < 10) {
      setError(copy.form.messageTooShort);
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("submit_failed");
      }

      setSuccess(copy.form.success);
      setForm(initialForm);
    } catch {
      setError(copy.form.error);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="surface-elevated rounded-[2rem] px-5 py-6 md:px-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Field
          id="name"
          label={copy.form.name}
          value={form.name}
          onChange={(value) => setForm((prev) => ({ ...prev, name: value }))}
          required
        />
        <Field
          id="email"
          label={copy.form.email}
          type="email"
          value={form.email}
          onChange={(value) => setForm((prev) => ({ ...prev, email: value }))}
          required
        />
      </div>

      <div className="mt-4">
        <Field
          id="company"
          label={copy.form.company}
          value={form.company}
          onChange={(value) => setForm((prev) => ({ ...prev, company: value }))}
        />
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="mb-2 block text-sm text-[var(--color-text-secondary)]">
          {copy.form.message}
        </label>
        <textarea
          id="message"
          value={form.message}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, message: event.target.value }))
          }
          rows={5}
          required
          className="min-h-36 w-full rounded-[1.2rem] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-soft)]"
        />
      </div>

      {error ? (
        <p className="mt-4 text-sm text-[var(--color-danger)]">{error}</p>
      ) : null}
      {success ? (
        <p className="mt-4 text-sm text-[var(--color-accent)]">{success}</p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-3 font-label text-sm font-medium text-[#10251b] disabled:cursor-not-allowed disabled:opacity-65"
      >
        <Send size={16} />
        {submitting ? copy.form.submitting : copy.form.submit}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-[var(--color-text-secondary)]">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        className="min-h-12 w-full rounded-[1.2rem] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-soft)]"
      />
    </div>
  );
}
