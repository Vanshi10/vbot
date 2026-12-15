function get(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${key}\n` +
        "Copy .env.example to .env.local and fill in the values."
    );
  }
  return value;
}

// Lazy getters — values are only read (and validated) when first accessed
// at request time, not at module import / build time.
export const env = {
  get AUTH_SECRET() {
    return get("AUTH_SECRET");
  },
  get GROQ_API_KEY() {
    return get("GROQ_API_KEY");
  },
  get POSTGRES_URL() {
    return get("POSTGRES_URL");
  },
};
