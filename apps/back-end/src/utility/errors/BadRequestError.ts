import type { ZodError } from "zod";

import z from "zod";

import APIError from "src/utility/errors/APIError";
import CodeError from "src/utility/errors/CodeError";

class BadRequestError extends CodeError {
  public constructor(parsingError?: ZodError, options?: ErrorOptions) {
    super(
      "BAD_REQUEST",
      `The provided request data is invalid.${parsingError ? "\n\n" + z.prettifyError(parsingError) : ""}`,
      options,
    );
  }

  public override toAPIError() {
    return new APIError(400, this.code, this.message);
  }
}

export default BadRequestError;
