import { az } from "@alextheman/utility";
import z from "zod";

export const changePasswordDataSchema = z.object({
  currentPassword: z.string(),
  newPassword: z.string().min(8).max(256),
  newPasswordAgain: z.string(),
});

export type ChangePasswordData = z.infer<typeof changePasswordDataSchema>;

export function parseChangePasswordData(input: unknown): ChangePasswordData {
  return az.with(changePasswordDataSchema).parse(input);
}
