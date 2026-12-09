"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AlertCircle, CircleCheck, Loader2, Send } from "lucide-react";
import type { ContactRequestBody, ContactResponse } from "@/types/portfolio";

type ContactErrors = Partial<Record<keyof ContactRequestBody, string>>;

const INITIAL_FORM_DATA: ContactRequestBody = {
  name: "",
  email: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isContactField(value: string): value is keyof ContactRequestBody {
  return value === "name" || value === "email" || value === "message";
}

function validateField(
  field: keyof ContactRequestBody,
  value: string
): string | undefined {
  const trimmedValue = value.trim();

  if (field === "name") {
    if (!trimmedValue) return "Full name is required.";
    if (trimmedValue.length < 2) {
      return "Full name must be at least 2 characters.";
    }
    return undefined;
  }

  if (field === "email") {
    if (!trimmedValue) return "Email is required.";
    if (!EMAIL_REGEX.test(trimmedValue)) {
      return "Please enter a valid email address.";
    }
    return undefined;
  }

  if (!trimmedValue) return "Message is required.";
  if (trimmedValue.length < 10) {
    return "Message must be at least 10 characters.";
  }
  return undefined;
}

function validateForm(formData: ContactRequestBody): ContactErrors {
  const errors: ContactErrors = {};
  const fields: (keyof ContactRequestBody)[] = ["name", "email", "message"];

  for (const field of fields) {
    const error = validateField(field, formData[field]);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}

export default function ContactForm() {
  const [formData, setFormData] =
    useState<ContactRequestBody>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    if (!isContactField(name)) {
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (successMessage) {
      setSuccessMessage("");
    }
    if (serverError) {
      setServerError("");
    }

    if (errors[name]) {
      const nextError = validateField(name, value);
      setErrors((prev) => ({
        ...prev,
        [name]: nextError,
      }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setServerError("");
      setSuccessMessage("");
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setServerError("");
    setSuccessMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      let data: ContactResponse | null = null;
      try {
        data = (await response.json()) as ContactResponse;
      } catch {
        data = null;
      }

      if (!response.ok || !data?.ok) {
        if (data?.errors) {
          setErrors(data.errors);
        }
        setServerError(
          data?.message ?? "Unable to send your message. Please try again."
        );
        return;
      }

      setFormData(INITIAL_FORM_DATA);
      setErrors({});
      setSuccessMessage(data.message);
    } catch {
      setServerError(
        "Network error while sending your message. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-busy={isSubmitting}
      className="rounded-2xl border border-slate-300/25 bg-[#1b073d]/80 p-6 shadow-lg backdrop-blur-[2px] sm:p-8"
    >
      <h2 className="mb-2 text-xl font-bold text-[#f9f9f9] sm:text-2xl">
        Send a Message
      </h2>
      <p className="mb-6 text-sm leading-relaxed text-[#f9f9f9]/85">
        Fill out the form below. Your input is validated both on the client and
        by the <code className="text-[#f0abfc]">POST /api/contact</code> route
        handler.
      </p>

      <div className="mb-5 flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-semibold text-[#f9f9f9]">
          Full name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          disabled={isSubmitting}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          placeholder="Nguyen Trung Kien"
          className={`w-full rounded-xl border bg-[#270d54]/90 px-3.5 py-2.5 text-sm text-[#f9f9f9] placeholder:text-slate-300/75 transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
            errors.name
              ? "border-rose-400 focus-visible:outline-rose-400"
              : "border-slate-400/50 focus:border-[#cb41c6]"
          }`}
        />
        {errors.name && (
          <p
            id="name-error"
            role="alert"
            className="text-sm font-medium text-rose-300"
          >
            {errors.name}
          </p>
        )}
      </div>

      <div className="mb-5 flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-semibold text-[#f9f9f9]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          disabled={isSubmitting}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          placeholder="you@example.com"
          className={`w-full rounded-xl border bg-[#270d54]/90 px-3.5 py-2.5 text-sm text-[#f9f9f9] placeholder:text-slate-300/75 transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
            errors.email
              ? "border-rose-400 focus-visible:outline-rose-400"
              : "border-slate-400/50 focus:border-[#cb41c6]"
          }`}
        />
        {errors.email && (
          <p
            id="email-error"
            role="alert"
            className="text-sm font-medium text-rose-300"
          >
            {errors.email}
          </p>
        )}
      </div>

      <div className="mb-6 flex flex-col gap-1.5">
        <label
          htmlFor="message"
          className="text-sm font-semibold text-[#f9f9f9]"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          disabled={isSubmitting}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="Write at least 10 characters..."
          className={`w-full resize-y rounded-xl border bg-[#270d54]/90 px-3.5 py-2.5 text-sm text-[#f9f9f9] placeholder:text-slate-300/75 transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
            errors.message
              ? "border-rose-400 focus-visible:outline-rose-400"
              : "border-slate-400/50 focus:border-[#cb41c6]"
          }`}
        />
        {errors.message && (
          <p
            id="message-error"
            role="alert"
            className="text-sm font-medium text-rose-300"
          >
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#a21caf] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#86198f] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2
              className="h-4 w-4 animate-spin motion-reduce:animate-none"
              aria-hidden="true"
            />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
      </button>

      {serverError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-400/50 bg-rose-950/75 px-4 py-3 text-sm font-medium text-rose-200"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-rose-300"
            aria-hidden="true"
          />
          <span>{serverError}</span>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-400/50 bg-emerald-950/75 px-4 py-3 text-sm font-medium text-emerald-200"
        >
          <CircleCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300"
            aria-hidden="true"
          />
          <span>{successMessage}</span>
        </div>
      )}
    </form>
  );
}