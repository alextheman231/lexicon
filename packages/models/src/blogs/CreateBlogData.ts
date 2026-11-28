import { az } from "@alextheman/utility";
import z from "zod";

import { BlogState } from "src/blogs/BlogState";

export const createBlogDataSchema = z.strictObject({
  content: z.record(z.string(), z.any()),
  state: z.enum(BlogState),
  title: z.string(),
});

export type CreateBlogData = z.infer<typeof createBlogDataSchema>;

export function parseCreateBlogData(input: unknown): CreateBlogData {
  return az.with(createBlogDataSchema).parse(input);
}
