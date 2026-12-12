"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { contactTopics, type ContactInput } from "@/lib/validation";
import { ArrowRight, Info } from "@/components/ui/Icons";

type Status = { tone: "ok" | "error"; text: string } | null;

const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    mode: "onSubmit",
    defaultValues: {
      name: "",
      email: "",
      topic: "early-access",
      message: "",
      consent: false,
      website: "",
    },
  });

  const [status, setStatus] = useState<Status>(null);

  const onSubmit = async (values: ContactInput) => {
    setStatus(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        forwarded?: boolean;
      };

      if (!response.ok || !data.ok) {
        setStatus({
          tone: "error",
          text: data.message ?? "Your message was not sent. Please try again.",
        });
        return;
      }

      setStatus({
        tone: "ok",
        text: data.forwarded
          ? "Thank you. Your message was sent to the MoniDey team."
          : "Thank you. Your message is recorded on the server. Email delivery is not connected in this preview yet, so a reply may take a little time.",
      });
      reset();
    } catch {
      setStatus({
        tone: "error",
        text: "We could not reach the server. Check your connection and try again.",
      });
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form__row">
        <div className="field">
          <label className="field__label" htmlFor="contact-name">
            Your name
          </label>
          <input
            id="contact-name"
            className="field__input"
            type="text"
            autoComplete="name"
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            {...register("name", {
              required: "Enter your name.",
              minLength: { value: 2, message: "Please use at least 2 characters." },
              maxLength: { value: 80, message: "Please keep your name under 80 characters." },
            })}
          />
          {errors.name ? (
            <p className="field__error" id="contact-name-error" role="alert">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="contact-email">
            Email address
          </label>
          <input
            id="contact-email"
            className="field__input"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            {...register("email", {
              required: "Enter your email address.",
              pattern: { value: emailPattern, message: "Enter a valid email address." },
            })}
          />
          {errors.email ? (
            <p className="field__error" id="contact-email-error" role="alert">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="contact-topic">
          What is this about?
        </label>
        <select id="contact-topic" className="field__select" {...register("topic")}>
          {contactTopics.map((topic) => (
            <option value={topic.value} key={topic.value}>
              {topic.label}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="contact-message">
          Your message
        </label>
        <textarea
          id="contact-message"
          className="field__textarea"
          placeholder="Tell us what you would like to know, or how you track money today."
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"}
          {...register("message", {
            required: "Write a short message so we can help.",
            minLength: { value: 20, message: "Please write at least 20 characters." },
            maxLength: { value: 2000, message: "Please keep your message under 2000 characters." },
          })}
        />
        {errors.message ? (
          <p className="field__error" id="contact-message-error" role="alert">
            {errors.message.message}
          </p>
        ) : (
          <p className="field__hint" id="contact-message-hint">
            A few sentences is enough. Do not include bank details.
          </p>
        )}
      </div>

      <div className="field">
        <label className="checkbox" htmlFor="contact-consent">
          <input
            id="contact-consent"
            type="checkbox"
            aria-invalid={errors.consent ? "true" : "false"}
            aria-describedby={errors.consent ? "contact-consent-error" : undefined}
            {...register("consent", {
              validate: (value) =>
                value === true || "Please agree to the privacy draft to continue.",
            })}
          />
          <span>
            I agree that my message can be stored so the MoniDey team can reply. See the{" "}
            <a href="/privacy">privacy draft</a>.
          </span>
        </label>
        {errors.consent ? (
          <p className="field__error" id="contact-consent-error" role="alert">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      <div aria-hidden="true" style={{ display: "none" }}>
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="form__foot">
        <button type="submit" className="btn" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send message"}
          {isSubmitting ? null : <ArrowRight />}
        </button>
        {status ? (
          <p
            className={`status ${status.tone === "error" ? "status--error" : "status--ok"}`}
            role="status"
            aria-live="polite"
          >
            {status.text}
          </p>
        ) : null}
        <p className="form-note">
          <Info
            width={14}
            height={14}
            style={{ display: "inline", verticalAlign: "-2px", marginRight: "0.4rem" }}
          />
          This form sends nothing by email until a provider is connected. Messages are stored on
          the server so they are not lost.
        </p>
      </div>
    </form>
  );
}
