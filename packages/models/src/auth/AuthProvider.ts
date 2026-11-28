import type { ObjectValue } from "@alextheman/utility";

export const AuthProvider = {
  END_TO_END: "END_TO_END",
  GOOGLE: "GOOGLE",
} as const;

export type AuthProvider = ObjectValue<typeof AuthProvider>;
