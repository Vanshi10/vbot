const required = ["AUTH_SECRET", "POSTGRES_URL", "GROQ_API_KEY"] as const;

type RequiredEnv = (typeof required)[number];

function validateEnv(): Record<RequiredEnv, string> {
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}\n` +
        "Copy .env.example to .env.local and fill in the values."
    );
  }

  return Object.fromEntries(
    required.map((key) => [key, process.env[key] as string])
  ) as Record<RequiredEnv, string>;
}

export const env = validateEnv();
