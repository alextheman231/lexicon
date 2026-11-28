import type { RequestHandler } from "express";
import type { ZodType } from "zod";

import { az } from "@alextheman/utility";

import BadRequestError from "src/utility/errors/BadRequestError";

function handleRequestBodyValidation(schema: ZodType): RequestHandler {
  return (request, _response, next) => {
    az.with(schema).parse(request.body, (error) => {
      return new BadRequestError(error);
    });

    next();
  };
}

export default handleRequestBodyValidation;
