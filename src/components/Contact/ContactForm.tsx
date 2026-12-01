"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import styles from "./ContactForm.module.css";

type Values = { name: string; email: string; message: string };

export function ContactForm({ email }: { email: string }) {
  const [values, setValues] = useState<Values>({ name: "", email: "", message: "" });
  const [opened, setOpened] = useState(false);

  const update = (key: keyof Values) => (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio enquiry — ${values.name.trim() || "website visitor"}`,
    );
    const body = encodeURIComponent(
      `${values.message}\n\n— ${values.name}\n${values.email}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="contact-name">
            Name
          </label>
          <input
            className={styles.input}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            value={values.name}
            onChange={update("name")}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="contact-email">
            Email
          </label>
          <input
            className={styles.input}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={values.email}
            onChange={update("email")}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-message">
          Message
        </label>
        <textarea
          className={styles.textarea}
          id="contact-message"
          name="message"
          placeholder="What would you like to build or discuss?"
          required
          value={values.message}
          onChange={update("message")}
        />
      </div>

      <div className={styles.footer}>
        <button className={styles.submit} type="submit">
          Send message
        </button>
        <p className={`mono ${styles.hint}`}>
          Not wired to a backend yet — sending opens your mail app with the message
          filled in.
        </p>
      </div>

      <p className={styles.status} role="status" aria-live="polite">
        {opened ? "Your mail app should be open with the message ready to send." : ""}
      </p>
    </form>
  );
}
