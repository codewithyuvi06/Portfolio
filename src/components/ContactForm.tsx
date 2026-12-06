import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { profile } from "../data/site";

interface Values {
  name: string;
  email: string;
  message: string;
}
type Errors = Partial<Record<keyof Values, string>>;
type Status = { kind: "idle" } | { kind: "opened" } | { kind: "unconfigured" };

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Enter your name (at least 2 characters).";
  if (!emailRe.test(v.email.trim())) e.email = "Enter a valid email address, like name@example.com.";
  if (v.message.trim().length < 10) e.message = "Write a message of at least 10 characters.";
  return e;
}

const fieldCls = (invalid: boolean) =>
  `mt-2 w-full rounded-md border bg-bg px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-accent ${
    invalid ? "border-red-500/70" : "border-line"
  }`;

/**
 * No backend is configured, so this form never claims to "send".
 * On success it opens the visitor's email app with a prefilled draft to the address in src/data/site.ts.
 */
export function ContactForm() {
  const [values, setValues] = useState<Values>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (errors[e.target.name as keyof Values]) setErrors(validate(next));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    if (!profile.email) {
      setStatus({ kind: "unconfigured" });
      return;
    }
    const subject = encodeURIComponent(
  `Portfolio message from ${values.name.trim()}`
);

const body = encodeURIComponent(
  `Hello Yubaraj,\n\n${values.message.trim()}\n\nRegards,\n${values.name.trim()}\n${values.email.trim()}`
);

const mailtoLink = `mailto:${profile.email}?subject=${subject}&body=${body}`;

const link = document.createElement("a");
link.href = mailtoLink;
link.click();

setStatus({ kind: "opened" });
  };

  const err = (k: keyof Values) => (errors[k] ? `${k}-error` : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-card border border-line bg-surface/60 p-6 sm:p-8" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium">Name</label>
          <input id="name" name="name" autoComplete="name" value={values.name} onChange={onChange} aria-invalid={!!errors.name} aria-describedby={err("name")} className={fieldCls(!!errors.name)} />
          {errors.name && <p id="name-error" className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium">Your email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} aria-invalid={!!errors.email} aria-describedby={err("email")} className={fieldCls(!!errors.email)} />
          {errors.email && <p id="email-error" className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="message" className="text-sm font-medium">Message</label>
        <textarea id="message" name="message" rows={5} value={values.message} onChange={onChange} aria-invalid={!!errors.message} aria-describedby={err("message")} className={`${fieldCls(!!errors.message)} resize-y`} />
        {errors.message && <p id="message-error" className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="inline-flex items-center justify-center rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-ink/85">
          Compose email
        </button>
        <p role="status" aria-live="polite" className="text-sm text-muted">
          {status.kind === "idle" && "This opens a draft in your email app. Nothing is sent from this page."}
          {status.kind === "opened" && "Your email app should now show a draft. Press send there to deliver it."}
          {status.kind === "unconfigured" && "No email address is set up yet. The site owner needs to add one in src/data/site.ts."}
        </p>
      </div>
    </form>
  );
}
