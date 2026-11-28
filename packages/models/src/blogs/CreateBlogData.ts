import type { AzParsingErrorHandler } from "@alextheman/utility";
import type { DataError } from "@alextheman/utility/v6";

import { az } from "@alextheman/utility";
import z from "zod";

import { BlogState } from "src/blogs/BlogState";

export const createBlogDataSchema = z.strictObject({
  content: z.record(z.string(), z.any()),
  state: z.enum(BlogState),
  title: z.string(),
});

export type CreateBlogData = z.infer<typeof createBlogDataSchema>;

export function parseCreateBlogData<ErrorType extends Error = DataError>(
  input: unknown,
  error?: AzParsingErrorHandler<ErrorType>,
): CreateBlogData {
  return az.with(createBlogDataSchema).parse(input, error);
}
