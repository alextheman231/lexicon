import { az } from "@alextheman/utility";
import z from "zod";

export const signInDataSchema = z.object({
  email: z.email(),
  password: z.string(),
});

export type SignInData = z.infer<typeof signInDataSchema>;

export function parseSignInData(input: unknown): SignInData {
  return az.with(signInDataSchema).parse(input);
}
