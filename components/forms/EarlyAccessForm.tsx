"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { accessGoals, type EarlyAccessInput } from "@/lib/validation";
import { ArrowRight } from "@/components/ui/Icons";

type Status = { tone: "ok" | "error"; text: string } | null;

const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export function EarlyAccessForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EarlyAccessInput>({
    mode: "onSubmit",
    defaultValues: {
      name: "",
      email: "",
      country: "",
      goal: "all",
      consent: false,
      website: "",
    },
  });

  const [status, setStatus] = useState<Status>(null);

  const onSubmit = async (values: EarlyAccessInput) => {
    setStatus(null);
    try {
      const response = await fetch("/api/early-access", {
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
          text: data.message ?? "Your request was not recorded. Please try again.",
        });
        return;
      }

      setStatus({
        tone: "ok",
        text: data.forwarded
          ? "Your early access request is with the team. We will contact you at this email address."
          : "Your early access request is recorded. Email confirmation is not connected in this preview, so no message will arrive yet.",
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
          <label className="field__label" htmlFor="access-name">
            Your name
          </label>
          <input
            id="access-name"
            className="field__input"
            type="text"
            autoComplete="name"
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "access-name-error" : undefined}
            {...register("name", {
              required: "Enter your name.",
              minLength: { value: 2, message: "Please use at least 2 characters." },
              maxLength: { value: 80, message: "Please keep your name under 80 characters." },
            })}
          />
          {errors.name ? (
            <p className="field__error" id="access-name-error" role="alert">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="access-email">
            Email address
          </label>
          <input
            id="access-email"
            className="field__input"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "access-email-error" : undefined}
            {...register("email", {
              required: "Enter your email address.",
              pattern: { value: emailPattern, message: "Enter a valid email address." },
            })}
          />
          {errors.email ? (
            <p className="field__error" id="access-email-error" role="alert">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="form__row">
        <div className="field">
          <label className="field__label" htmlFor="access-country">
            Country <span className="field__required">(optional)</span>
          </label>
          <input
            id="access-country"
            className="field__input"
            type="text"
            autoComplete="country-name"
            {...register("country", {
              maxLength: { value: 60, message: "Please use 60 characters or fewer." },
            })}
          />
        </div>

        <div className="field">
          <label className="field__label" htmlFor="access-goal">
            What would help most?
          </label>
          <select id="access-goal" className="field__select" {...register("goal")}>
            {accessGoals.map((goal) => (
              <option value={goal.value} key={goal.value}>
                {goal.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label className="checkbox" htmlFor="access-consent">
          <input
            id="access-consent"
            type="checkbox"
            aria-invalid={errors.consent ? "true" : "false"}
            aria-describedby={errors.consent ? "access-consent-error" : undefined}
            {...register("consent", {
              validate: (value) =>
                value === true || "Please agree to the privacy draft to continue.",
            })}
          />
          <span>
            I agree that my details can be stored for the early access list. See the{" "}
            <a href="/privacy">privacy draft</a>.
          </span>
        </label>
        {errors.consent ? (
          <p className="field__error" id="access-consent-error" role="alert">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      <div aria-hidden="true" style={{ display: "none" }}>
        <label htmlFor="access-website">Leave this field empty</label>
        <input
          id="access-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="form__foot">
        <button type="submit" className="btn" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Request early access"}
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
          Joining the list does not create an account, install an app or guarantee access. It tells
          us you are interested.
        </p>
      </div>
    </form>
  );
}
