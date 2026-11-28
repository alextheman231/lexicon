import type { ObjectValue } from "@alextheman/utility";

export const UserState = {
  INCOMPLETE: "incomplete",
  VERIFIED: "verified",
} as const;

export type UserState = ObjectValue<typeof UserState>;
