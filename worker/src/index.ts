interface Env {
  ASSETS: Fetcher;
  RESEND_API_KEY: string;
  ALLOWED_ORIGINS: string;
  FROM_EMAIL: string;
  TO_EMAIL: string;
}

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const securityHeaders: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "X-Frame-Options": "DENY",
};

const allowedOrigins = (env: Env) =>
  (env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

const isContactPayload = (value: unknown): value is ContactPayload => {
  if (typeof value !== "object" || value === null) return false;
  const { name, email, subject, message } = value as Record<string, unknown>;
  return [name, email, subject, message].every(
    (field) =>
      typeof field === "string" &&
      field.trim().length > 0 &&
      !/[\r\n]/.test(field)
  );
};

const validate = ({ name, email, subject, message }: ContactPayload) => {
  if (name.length < 2 || name.length > 100) return "Name must be 2-100 characters";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return "Please enter a valid email address";
  if (subject.length < 3 || subject.length > 100)
    return "Subject must be 3-100 characters";
  if (message.length < 10 || message.length > 1000)
    return "Message must be 10-1000 characters";
  return null;
};

const json = (body: object | string, status: number, origin?: string) => {
  const headers = new Headers({
    "Content-Type": "application/json",
    ...(origin
      ? {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
          Vary: "Origin",
        }
      : {}),
    ...securityHeaders,
  });
  return status === 204
    ? new Response(null, { status, headers })
    : new Response(
        typeof body === "string" ? body : JSON.stringify(body),
        { status, headers }
      );
};

const withSecurityHeaders = (response: Response) => {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(securityHeaders)) {
    headers.set(name, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};

const handleContact = async (request: Request, env: Env) => {
  const origin = request.headers.get("Origin") ?? "";
  if (!origin || !allowedOrigins(env).includes(origin)) {
    return json({ error: "Origin not allowed" }, 403);
  }

  if (request.method === "OPTIONS") {
    return json("", 204, origin);
  }

  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, 405, origin);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400, origin);
  }

  if (!isContactPayload(payload)) {
    return json({ error: "Invalid form submission" }, 400, origin);
  }

  const { name, email, subject, message } = payload;
  const invalidReason = validate({ name, email, subject, message });
  if (invalidReason) {
    return json({ error: invalidReason }, 400, origin);
  }

  if (!env.RESEND_API_KEY || !env.FROM_EMAIL || !env.TO_EMAIL) {
    console.error("Contact Worker configuration is incomplete");
    return json({ error: "Mail service unavailable" }, 500, origin);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.FROM_EMAIL,
        to: [env.TO_EMAIL],
        reply_to: email,
        subject: `Portfolio Contact: ${subject}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Subject: ${subject}`,
          "",
          "Message:",
          message,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error("Resend request failed with status", response.status);
      return json({ error: "Failed to send email" }, 502, origin);
    }

    return json({ success: true, message: "Email sent successfully" }, 200, origin);
  } catch (error) {
    console.error("Resend request error", error);
    return json({ error: "Failed to send email" }, 502, origin);
  }
};

export default {
  async fetch(request, env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contact") {
      return handleContact(request, env);
    }
    return withSecurityHeaders(await env.ASSETS.fetch(request));
  },
} satisfies ExportedHandler<Env>;
