import { az } from "@alextheman/utility";
import z from "zod";

import { BlogState } from "src/blogs/BlogState";
import { createBlogDataSchema } from "src/blogs/CreateBlogData";

export const editBlogDataSchema = createBlogDataSchema
  .omit({
    state: true,
  })
  .extend({
    state: z.enum(BlogState),
  });

export type EditBlogData = z.infer<typeof editBlogDataSchema>;

export function parseEditBlogData(input: unknown): EditBlogData {
  return az.with(editBlogDataSchema).parse(input);
}
