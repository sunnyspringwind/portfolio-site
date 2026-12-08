const parseOrigins = (value: string | undefined) =>
  (value ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

export const appConfig = {
  port: Number(process.env.PORT ?? 3000),
  env: process.env.NODE_ENV ?? "development",
  allowedOrigins: parseOrigins(
    process.env.ALLOWED_ORIGINS ?? "http://localhost:5173"
  ),
  adminApiKey: process.env.ADMIN_API_KEY ?? "",
};
