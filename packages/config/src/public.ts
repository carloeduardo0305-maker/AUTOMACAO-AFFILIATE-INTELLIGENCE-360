import { z } from "zod";

export const environmentSchema = z.enum([
  "development",
  "test",
  "staging",
  "production",
]);
export type AppEnvironment = z.infer<typeof environmentSchema>;

export const productIdentity = {
  name: "Affiliate Intelligence 360",
  shortName: "AI360",
  description: "Fundação tecnológica para operações de afiliados.",
  version: "0.1.0",
  stage: "Prompt 03 · Fundação tecnológica",
  locale: "pt-BR",
  currency: "BRL",
  timeZone: "America/Sao_Paulo",
  appearance: { theme: "system", accent: "#10B981" },
  institution: {},
} as const;

const publicSchema = z.object({
  APP_ENV: environmentSchema,
  APP_NAME: z.string().trim().min(1).max(80).default(productIdentity.name),
  APP_URL: z.url({ protocol: /^https?$/ }).default("http://localhost:3000"),
  DEFAULT_LOCALE: z
    .string()
    .refine(
      (value) => Intl.DateTimeFormat.supportedLocalesOf(value).length > 0,
      {
        message: "Unsupported locale",
      },
    )
    .default(productIdentity.locale),
  DEFAULT_CURRENCY: z
    .string()
    .regex(/^[A-Z]{3}$/)
    .default(productIdentity.currency),
  DEFAULT_TIMEZONE: z
    .string()
    .refine((value) => {
      try {
        new Intl.DateTimeFormat("en", { timeZone: value });
        return true;
      } catch {
        return false;
      }
    }, "Invalid time zone")
    .default(productIdentity.timeZone),
});

export function readPublicConfig(
  env: Readonly<Record<string, string | undefined>>,
) {
  const config = publicSchema.parse({
    APP_ENV: env.APP_ENV ?? env.NODE_ENV ?? "development",
    APP_NAME: env.APP_NAME,
    APP_URL: env.APP_URL,
    DEFAULT_LOCALE: env.DEFAULT_LOCALE,
    DEFAULT_CURRENCY: env.DEFAULT_CURRENCY,
    DEFAULT_TIMEZONE: env.DEFAULT_TIMEZONE,
  });
  return {
    ...productIdentity,
    environment: config.APP_ENV,
    name: config.APP_NAME,
    url: config.APP_URL,
    locale: config.DEFAULT_LOCALE,
    currency: config.DEFAULT_CURRENCY,
    timeZone: config.DEFAULT_TIMEZONE,
  };
}
