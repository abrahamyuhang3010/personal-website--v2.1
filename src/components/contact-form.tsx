"use client";

import { Send } from "lucide-react";
import { useState } from "react";

import type { SiteCopy } from "@/data/site";

type ContactFormProps = {
  copy: SiteCopy["contact"];
  recipientEmail: string;
};

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialForm: FormState = {
  name: "",
  email: "",
  company: "",
  message: "",
};

function buildMailtoHref(recipientEmail: string, form: FormState) {
  const subject = `Portfolio inquiry from ${form.name.trim()}`;
  const body = [
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Company / Team: ${form.company.trim() || "-"}`,
    "",
    form.message.trim(),
  ].join("\n");

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm({
  copy,
  recipientEmail,
}: ContactFormProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const nameInvalid = Boolean(error) && !form.name.trim();
  const emailInvalid =
    Boolean(error) &&
    (!form.email.trim() || !emailPattern.test(form.email));
  const messageInvalid =
    Boolean(error) &&
    (!form.message.trim() || form.message.trim().length < 10);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError(copy.form.required);
      return;
    }

    if (!emailPattern.test(form.email)) {
      setError(copy.form.emailInvalid);
      return;
    }

    if (form.message.trim().length < 10) {
      setError(copy.form.messageTooShort);
      return;
    }

    if (!recipientEmail.trim()) {
      setError(copy.form.error);
      return;
    }

    try {
      const nextForm = { ...form };
      const mailtoHref = buildMailtoHref(recipientEmail, nextForm);

      setSuccess(copy.form.success);
      setForm(initialForm);
      window.location.href = mailtoHref;
    } catch {
      setError(copy.form.error);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="ui-card" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <Field
          id="name"
          label={copy.form.name}
          value={form.name}
          onChange={(value) => setForm((prev) => ({ ...prev, name: value }))}
          invalid={nameInvalid}
          required
        />
        <Field
          id="email"
          label={copy.form.email}
          type="email"
          value={form.email}
          onChange={(value) => setForm((prev) => ({ ...prev, email: value }))}
          invalid={emailInvalid}
          required
        />
      </div>

      <div className="mt-4 hidden md:block">
        <Field
          id="company"
          label={copy.form.company}
          value={form.company}
          onChange={(value) => setForm((prev) => ({ ...prev, company: value }))}
        />
      </div>

      <details className="ui-panel-muted mt-4 md:hidden">
        <summary className="meta-label cursor-pointer list-none">
          {copy.form.company}
        </summary>
        <div className="mt-3">
          <Field
            id="company-mobile"
            label={copy.form.company}
            value={form.company}
            onChange={(value) => setForm((prev) => ({ ...prev, company: value }))}
          />
        </div>
      </details>

      <div className="mt-4">
        <label htmlFor="message" className="form-label">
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
          aria-invalid={messageInvalid || undefined}
          className="form-control form-control--textarea"
        />
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-4 text-[length:var(--text-small)] leading-6 text-[var(--color-danger)]"
        >
          {error}
        </p>
      ) : null}
      {success ? (
        <p
          aria-live="polite"
          className="mt-4 text-[length:var(--text-small)] leading-6 text-[var(--color-accent)]"
        >
          {success}
        </p>
      ) : null}

      <button
        type="submit"
        className="ui-button ui-button-primary mt-6 w-full sm:w-auto"
      >
        <Send size={16} />
        {copy.form.submit}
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
  invalid = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  invalid?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        aria-invalid={invalid || undefined}
        className="form-control"
      />
    </div>
  );
}
