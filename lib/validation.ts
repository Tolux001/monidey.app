import { z } from "zod";

const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

const email = z
  .string()
  .trim()
  .min(1, "Enter your email address.")
  .max(160, "That email address is too long.")
  .refine((value) => emailPattern.test(value), "Enter a valid email address.");

export const contactTopics = [
  { value: "early-access", label: "Early access" },
  { value: "product-feedback", label: "Product feedback" },
  { value: "partnership", label: "Partnership or press" },
  { value: "other", label: "Something else" },
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name.")
    .max(80, "Please keep your name under 80 characters."),
  email,
  topic: z.enum(contactTopics.map((topic) => topic.value) as [string, ...string[]]),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters so we can help.")
    .max(2000, "Please keep your message under 2000 characters."),
  consent: z
    .boolean()
    .refine((value) => value === true, "Please agree to the privacy draft to continue."),
  /** Honeypot: hidden from people, filled by bots. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export const accessGoals = [
  { value: "understand-spending", label: "Understanding my spending" },
  { value: "keep-to-budget", label: "Keeping to a monthly budget" },
  { value: "reach-goal", label: "Reaching a savings goal" },
  { value: "all", label: "All of these" },
] as const;

export const earlyAccessSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name.")
    .max(80, "Please keep your name under 80 characters."),
  email,
  country: z
    .string()
    .trim()
    .max(60, "Please use 60 characters or fewer.")
    .optional()
    .or(z.literal("")),
  goal: z.enum(accessGoals.map((goal) => goal.value) as [string, ...string[]]),
  consent: z
    .boolean()
    .refine((value) => value === true, "Please agree to the privacy draft to continue."),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type EarlyAccessInput = z.infer<typeof earlyAccessSchema>;
