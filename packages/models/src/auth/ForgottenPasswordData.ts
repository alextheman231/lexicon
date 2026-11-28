import { az } from "@alextheman/utility";
import z from "zod";

export const forgottenPasswordDataSchema = z.object({
  email: z.email(),
});

export type ForgottenPasswordData = z.infer<typeof forgottenPasswordDataSchema>;

export function parseForgottenPasswordData(input: unknown): ForgottenPasswordData {
  return az.with(forgottenPasswordDataSchema).parse(input);
}
