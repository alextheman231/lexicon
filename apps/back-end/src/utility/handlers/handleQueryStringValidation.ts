import type { RequestHandler } from "express";
import type { ZodType } from "zod";

import { az } from "@alextheman/utility";

import InvalidQueryStringError from "src/utility/errors/InvalidQueryStringError";

function handleQueryStringValidation(schema: ZodType): RequestHandler {
  return (request, _response, next) => {
    az.with(schema).parse(request.query, (error) => {
      return new InvalidQueryStringError({ query: request.query }, error);
    });
    next();
  };
}

export default handleQueryStringValidation;
