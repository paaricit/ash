"use client";

import { useState } from "react";
import { enquirySchema } from "@/lib/enquiry";
import { site } from "@/content/site";
import { PillButton } from "@/components/ui/PillButton";

type FieldErrors = Partial<Record<string, string>>;

export function EnquiryForm() {
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setStatus("idle");

    const form = new FormData(event.currentTarget);
    const values = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      brings: String(form.get("brings") ?? ""),
      about: String(form.get("about") ?? ""),
      format: String(form.get("format") ?? ""),
      anythingElse: String(form.get("anythingElse") ?? ""),
      website: String(form.get("website") ?? ""),
    };

    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  if (status === "success") {
    return (
      <div className="border border-rule bg-paper-deep p-8">
        <p className="m-0 text-ink">{site.form.success}</p>
        <p className="m-0 mt-3 text-ink-soft">{site.contact.responseTime}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <p className="sr-only" aria-live="polite">
        {Object.values(errors).join(" ")}
      </p>
      <Field
        id="name"
        label={site.form.labels.name}
        error={errors.name}
        required
      />
      <Field
        id="email"
        label={site.form.labels.email}
        type="email"
        error={errors.email}
        required
      />
      <Field id="phone" label={site.form.labels.phone} type="tel" error={errors.phone} />
      <Field
        id="brings"
        label={site.form.labels.brings}
        as="textarea"
        placeholder={site.form.bringsPlaceholder}
        error={errors.brings}
      />
      <p className="m-0 -mt-3 text-ink-soft" style={{ fontSize: "var(--text-small)" }}>
        {site.form.emailHonesty}
      </p>
      <fieldset className="border-0 m-0 p-0">
        <legend className="mb-3 text-ink" style={{ fontSize: "var(--text-small)" }}>
          {site.form.labels.about}
        </legend>
        <div className="flex flex-col gap-2">
          {site.form.aboutOptions.map((option) => (
            <label key={option.value} className="flex items-center gap-3 text-ink-soft">
              <input type="radio" name="about" value={option.value} />
              {option.label}
            </label>
          ))}
        </div>
        {errors.about ? <Error id="about-error">{errors.about}</Error> : null}
      </fieldset>
      <fieldset className="border-0 m-0 p-0">
        <legend className="mb-3 text-ink" style={{ fontSize: "var(--text-small)" }}>
          {site.form.labels.format}
        </legend>
        <div className="flex flex-col gap-2">
          {site.form.formatOptions.map((option) => (
            <label key={option.value} className="flex items-center gap-3 text-ink-soft">
              <input type="radio" name="format" value={option.value} />
              {option.label}
            </label>
          ))}
        </div>
        {errors.format ? <Error id="format-error">{errors.format}</Error> : null}
      </fieldset>
      <Field
        id="anythingElse"
        label={site.form.labels.anythingElse}
        as="textarea"
        error={errors.anythingElse}
      />
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <PillButton type="submit" disabled={pending}>
        {pending ? "Sending…" : site.cta.sendEnquiry}
      </PillButton>
      {status === "error" ? (
        <p className="m-0 text-ink-soft" role="status">
          {site.form.failure} {site.contact.email}.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  id,
  label,
  type = "text",
  as,
  placeholder,
  error,
  required,
}: {
  id: string;
  label: string;
  type?: string;
  as?: "textarea";
  placeholder?: string;
  error?: string;
  required?: boolean;
}) {
  const describedBy = error ? `${id}-error` : undefined;
  const fieldClass =
    "w-full bg-paper border border-rule text-ink p-3 font-sans text-body";

  return (
    <div>
      <label htmlFor={id} className="block mb-2 text-ink" style={{ fontSize: "var(--text-small)" }}>
        {label}
        {required ? " *" : ""}
      </label>
      {as === "textarea" ? (
        <textarea
          id={id}
          name={id}
          rows={5}
          placeholder={placeholder}
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          className={fieldClass}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          className={fieldClass}
        />
      )}
      {error ? <Error id={`${id}-error`}>{error}</Error> : null}
    </div>
  );
}

function Error({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="m-0 mt-2 text-accent" style={{ fontSize: "var(--text-small)" }}>
      {children}
    </p>
  );
}
