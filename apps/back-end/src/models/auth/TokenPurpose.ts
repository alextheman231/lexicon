import type { ObjectValue } from "@alextheman/utility";

export const TokenPurpose = {
  COMPLETE_SIGN_UP: "COMPLETE_SIGN_UP",
  FORGOTTEN_PASSWORD: "FORGOTTEN_PASSWORD",
} as const;
export type TokenPurpose = ObjectValue<typeof TokenPurpose>;
