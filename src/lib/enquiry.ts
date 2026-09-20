import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  email: z.email("Please enter a valid email address."),
  phone: z.string().trim().optional().or(z.literal("")),
  brings: z.string().trim().optional().or(z.literal("")),
  about: z.enum(["individual", "couples", "family", "child"], {
    error: "Please choose what you are enquiring about.",
  }),
  format: z.enum(["in-person", "online"], {
    error: "Please choose a preferred format.",
  }),
  anythingElse: z.string().trim().optional().or(z.literal("")),
  website: z.string().optional().or(z.literal("")),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
