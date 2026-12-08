import nodemailer from "nodemailer";
import { google } from "googleapis";
import type SMTPTransport from "nodemailer/lib/smtp-transport";

interface NetlifyEvent {
  httpMethod: string;
  body: string | null;
  headers?: Record<string, string | undefined>;
}

type NetlifyResponse = {
  statusCode: number;
  body: string;
  headers: Record<string, string>;
};

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const allowedOrigins = () =>
  (process.env.ALLOWED_ORIGIN ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

const requestOrigin = (event: NetlifyEvent) =>
  Object.entries(event.headers ?? {}).find(
    ([key]) => key.toLowerCase() === "origin"
  )?.[1];

const isAllowedOrigin = (event: NetlifyEvent) => {
  const origin = requestOrigin(event);
  return Boolean(origin && allowedOrigins().includes(origin));
};

const jsonResponse = (
  body: object | string,
  statusCode: number,
  event: NetlifyEvent
): NetlifyResponse => ({
  statusCode,
  body: typeof body === "string" ? body : JSON.stringify(body),
  headers: {
    "Access-Control-Allow-Origin": requestOrigin(event) ?? "",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
    "Content-Type": "application/json",
  },
});

const isContactPayload = (value: unknown): value is ContactPayload => {
  if (typeof value !== "object" || value === null) return false;
  const { name, email, subject, message } = value as Record<string, unknown>;
  const fields = { name, email, subject, message };
  return Object.values(fields).every(
    (field) =>
      typeof field === "string" &&
      field.trim().length > 0 &&
      !/[\r\n]/.test(field)
  );
};

const validate = (payload: ContactPayload): string | null => {
  const { name, email, subject, message } = payload;
  if (name.length < 2 || name.length > 100)
    return "Name must be 2-100 characters";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return "Please enter a valid email address";
  if (subject.length < 3 || subject.length > 100)
    return "Subject must be 3-100 characters";
  if (message.length < 10 || message.length > 1000)
    return "Message must be 10-1000 characters";
  return null;
};

const handler = async (event: NetlifyEvent): Promise<NetlifyResponse> => {
  if (!isAllowedOrigin(event)) {
    return jsonResponse({ error: "Origin not allowed" }, 403, event);
  }

  if (event.httpMethod === "OPTIONS") {
    return jsonResponse("", 204, event);
  }

  if (event.httpMethod !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405, event);
  }

  if (!event.body) {
    return jsonResponse({ error: "Missing request body" }, 400, event);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(event.body);
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400, event);
  }

  if (!isContactPayload(payload)) {
    return jsonResponse({ error: "Invalid form submission" }, 400, event);
  }

  const { name, email, subject, message } = payload;
  const invalidReason = validate({ name, email, subject, message });
  if (invalidReason) {
    return jsonResponse({ error: invalidReason }, 400, event);
  }

  const {
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    GOOGLE_REFRESH_TOKEN,
    USER_MAIL,
  } = process.env;
  if (
    !GOOGLE_CLIENT_ID ||
    !GOOGLE_CLIENT_SECRET ||
    !GOOGLE_REFRESH_TOKEN ||
    !USER_MAIL
  ) {
    console.error("Mailer configuration is incomplete");
    return jsonResponse({ error: "Mail service unavailable" }, 500, event);
  }

  try {
    const oauth2Client = new google.auth.OAuth2(
      GOOGLE_CLIENT_ID,
      GOOGLE_CLIENT_SECRET,
      "https://developers.google.com/oauthplayground"
    );
    oauth2Client.setCredentials({ refresh_token: GOOGLE_REFRESH_TOKEN });

    const { token: accessToken } = await oauth2Client.getAccessToken();
    if (!accessToken) throw new Error("Unable to obtain access token");

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAuth2",
        user: USER_MAIL,
        clientId: GOOGLE_CLIENT_ID,
        clientSecret: GOOGLE_CLIENT_SECRET,
        refreshToken: GOOGLE_REFRESH_TOKEN,
        accessToken,
      },
    } as SMTPTransport.Options);

    // Plain text avoids injecting user-controlled HTML into the email body.
    await transporter.sendMail({
      from: USER_MAIL,
      to: USER_MAIL,
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    return jsonResponse(
      { success: true, message: "Email sent successfully" },
      200,
      event
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return jsonResponse({ error: "Failed to send email" }, 500, event);
  }
};

export { handler };
