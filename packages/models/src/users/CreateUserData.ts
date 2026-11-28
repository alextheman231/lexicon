import { az } from "@alextheman/utility";
import z from "zod";

export const createUserDataSchema = z.object({
  dateOfBirth: z.coerce.date(),
  description: z.string().nullable(),
  displayName: z.string().max(50).nullable(),
  email: z.email(),
  persistDateOfBirth: z.boolean(),
  username: z.string().max(100),
});

export type CreateUserData = z.infer<typeof createUserDataSchema>;

export function parseCreateUserData(input: unknown): CreateUserData {
  return az.with(createUserDataSchema).parse(input);
}
