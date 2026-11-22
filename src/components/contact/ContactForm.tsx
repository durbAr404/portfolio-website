"use client";

/**
 * Contact form: client-side validation with the same Zod schema as the API,
 * inline error messages, a hidden honeypot field, and an email fallback link
 * if sending fails.
 */
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  contactSchema,
  fieldErrors,
  type ContactField,
  type ContactInput,
} from "@/lib/validation";
import { mailtoHref } from "@/content/site";
import styles from "./ContactForm.module.css";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<ContactField, string>>;

const FIELDS: {
  name: ContactField;
  label: string;
  required: boolean;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
}[] = [
  { name: "name", label: "Name", required: true, autoComplete: "name" },
  {
    name: "email",
    label: "Email",
    required: true,
    type: "email",
    autoComplete: "email",
  },
  {
    name: "jobTitle",
    label: "Job title / occupation",
    required: false,
    autoComplete: "organization-title",
  },
  {
    name: "organisation",
    label: "Organisation",
    required: false,
    autoComplete: "organization",
  },
  { name: "subject", label: "Subject", required: false },
  { name: "message", label: "Message", required: true, multiline: true },
];

const EMPTY: Required<ContactInput> = {
  name: "",
  email: "",
  jobTitle: "",
  organisation: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<Required<ContactInput>>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<
    Partial<Record<ContactField, boolean>>
  >({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const startedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function validate(next: Required<ContactInput>): Errors {
    const result = contactSchema.safeParse(next);
    return result.success ? {} : fieldErrors(result.error);
  }

  function update(name: ContactField, value: string) {
    const next = { ...values, [name]: value };
    setValues(next);
    // Once a field has been visited, keep its error message current as the user types.
    if (touched[name])
      setErrors((prev) => ({ ...prev, [name]: validate(next)[name] }));
  }

  function blur(name: ContactField) {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(values)[name] }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return; // guard against double submits

    const clientErrors = validate(values);
    setTouched(Object.fromEntries(FIELDS.map((f) => [f.name, true])));
    setErrors(clientErrors);
    const firstInvalid = FIELDS.find((f) => clientErrors[f.name]);
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)
        ?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: honeypot.current?.value ?? "",
          startedAt: startedAt.current,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fields?: Errors;
      };
      if (response.ok && data.ok) {
        setStatus("success");
        setValues(EMPTY);
        setTouched({});
        return;
      }
      if (data.fields) setErrors(data.fields);
      setServerMessage(data.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerMessage(
        "Couldn't reach the server. Check your connection and try again.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className={styles.success} role="status">
        <h2>Message sent.</h2>
        <p>
          Thanks for getting in touch. I&apos;ll reply to the email address you
          provided.
        </p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            startedAt.current = Date.now();
            setStatus("idle");
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";

  const renderField = (field: (typeof FIELDS)[number]) => {
    const id = `contact-${field.name}`;
    const errorId = `${id}-error`;
    const error = touched[field.name] ? errors[field.name] : undefined;
    const common = {
      id,
      name: field.name,
      value: values[field.name],
      onChange: (e: { target: { value: string } }) =>
        update(field.name, e.target.value),
      onBlur: () => blur(field.name),
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? errorId : undefined,
      "aria-required": field.required || undefined,
      autoComplete: field.autoComplete,
      className: styles.input,
      disabled: submitting,
    };
    return (
      <div key={field.name} className={styles.field}>
        <div className={styles.labelRow}>
          <label htmlFor={id} className={styles.label}>
            {field.label}
            {field.required && (
              <>
                <span className={styles.required} aria-hidden="true">
                  *
                </span>
                <span className="vh"> (required)</span>
              </>
            )}
          </label>
          {!field.required && <span className={styles.hint}>Optional</span>}
        </div>
        {field.multiline ? (
          <textarea {...common} rows={7} />
        ) : (
          <input {...common} type={field.type ?? "text"} />
        )}
        {error && (
          <p id={errorId} className={styles.error}>
            {error}
          </p>
        )}
      </div>
    );
  };

  const [name, email, jobTitle, organisation, subject, message] = FIELDS;

  return (
    <form
      ref={formRef}
      className={styles.form}
      onSubmit={submit}
      noValidate
      aria-describedby="form-note"
    >
      <p id="form-note" className={styles.hint}>
        Fields marked <span className={styles.required}>*</span> are required.
      </p>
      <div className={styles.row}>
        {renderField(name!)}
        {renderField(email!)}
      </div>
      <div className={styles.row}>
        {renderField(jobTitle!)}
        {renderField(organisation!)}
      </div>
      {renderField(subject!)}
      {renderField(message!)}

      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          ref={honeypot}
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className={styles.footer}>
        <div aria-live="polite" className={styles.status}>
          {status === "error" && serverMessage && (
            <p className={styles.statusError} role="alert">
              {serverMessage}
              {mailtoHref && (
                <>
                  {" "}
                  You can also{" "}
                  <a href={mailtoHref} className="link">
                    email me directly
                  </a>
                  .
                </>
              )}
            </p>
          )}
          {submitting && <span className="vh">Sending your message…</span>}
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
          aria-disabled={submitting}
        >
          {submitting ? (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--space-3)",
              }}
            >
              <span className={styles.spinner} aria-hidden="true" /> Sending…
            </span>
          ) : (
            "Send message"
          )}
        </button>
      </div>
    </form>
  );
}
