import { z } from "zod";

export const businessTypes = [
  "Automobile service workshop",
  "Manufacturing",
  "Retail or wholesale",
  "Clinic",
  "Hotel",
  "Other",
] as const;

/** Validates the audit booking form before it is sent to Formspree. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Please enter your name." })
    .max(100, { error: "Please keep your name under 100 characters." }),
  business: z
    .string()
    .trim()
    .min(2, { error: "Please enter your business name." })
    .max(120, { error: "Please keep the business name under 120 characters." }),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ]{9,16}$/, {
      error: "Please enter a phone number, for example 077 123 4567.",
    }),
  businessType: z.enum(businessTypes, { error: "Please choose the type of business." }),
  town: z.string().trim().max(80, { error: "Please keep the town under 80 characters." }),
  email: z
    .string()
    .trim()
    .max(200)
    .refine((value) => value === "" || z.email().safeParse(value).success, {
      error: "Please enter a valid email address, or leave it empty.",
    }),
  message: z.string().trim().max(2000, { error: "Please keep this under 2000 characters." }),
  /** Honeypot. Hidden from people, so anything in it is from a bot. */
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
