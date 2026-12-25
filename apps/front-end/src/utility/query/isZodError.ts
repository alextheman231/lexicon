import { DataError } from "@alextheman/utility";

function isZodError(error: unknown): boolean {
  return DataError.check(error) && error.code === "ZOD_ERROR";
}

export default isZodError;
