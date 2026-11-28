import type { ObjectValue } from "@alextheman/utility";

export const UserState = {
  INCOMPLETE: "INCOMPLETE",
  VERIFIED: "VERIFIED",
} as const;

export type UserState = ObjectValue<typeof UserState>;
