import { NextRequest, NextResponse } from "next/server";
import type { ContactRequestBody, ContactResponse } from "@/types/portfolio";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactPayload(
  payload: ContactRequestBody
): Partial<Record<keyof ContactRequestBody, string>> {
  const errors: Partial<Record<keyof ContactRequestBody, string>> = {};

  const name = payload.name.trim();
  const email = payload.email.trim();
  const message = payload.message.trim();

  if (!name) {
    errors.name = "Full name is required.";
  } else if (name.length < 2) {
    errors.name = "Full name must be at least 2 characters.";
  }

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!message) {
    errors.message = "Message is required.";
  } else if (message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;

  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json<ContactResponse>(
      {
        ok: false,
        message: "Invalid JSON request body.",
      },
      { status: 400 }
    );
  }

  if (typeof rawBody !== "object" || rawBody === null || Array.isArray(rawBody)) {
    return NextResponse.json<ContactResponse>(
      {
        ok: false,
        message: "Request body must be a JSON object.",
      },
      { status: 400 }
    );
  }

  const record = rawBody as Record<string, unknown>;
  const payload: ContactRequestBody = {
    name: typeof record.name === "string" ? record.name : "",
    email: typeof record.email === "string" ? record.email : "",
    message: typeof record.message === "string" ? record.message : "",
  };

  const errors = validateContactPayload(payload);

  if (Object.keys(errors).length > 0) {
    return NextResponse.json<ContactResponse>(
      {
        ok: false,
        message: "Please fix the validation errors and try again.",
        errors,
      },
      { status: 400 }
    );
  }

  return NextResponse.json<ContactResponse>(
    {
      ok: true,
      message: `Thank you, ${payload.name.trim()}! Your message has been received.`,
    },
    { status: 200 }
  );
}