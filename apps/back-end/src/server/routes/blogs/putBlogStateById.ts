import type { Router } from "express";

import { secondsToMs, UUID_REGEX_PATTERN } from "@alextheman/utility";
import { editBlogStateDataSchema, parseEditBlogStateData } from "@lexicon/models";

import { getConnection } from "src/database/connection";
import selectBlog from "src/models/blogs/selectBlog";
import changeBlogState from "src/services/blogs/changeBlogState";
import APIError from "src/utility/errors/APIError";
import DataError from "src/utility/errors/DataError";
import ForbiddenAccessError from "src/utility/errors/ForbiddenAccessError";
import ResourceNotFoundError from "src/utility/errors/ResourceNotFoundError";
import handleAuthenticatedEndpointMiddleware from "src/utility/handlers/handleAuthenticatedEndpointMiddleware";
import handleRateLimit from "src/utility/handlers/handleRateLimit";
import handleRequestBodyValidation from "src/utility/handlers/handleRequestBodyValidation";

function putBlogStateById(blogs: Router) {
  blogs.put(
    RegExp(`^/(?<blogId>${UUID_REGEX_PATTERN})/state`),
    handleRateLimit({
      limit: 10,
      windowMs: secondsToMs(10),
    }),
    handleRequestBodyValidation(editBlogStateDataSchema),
    handleAuthenticatedEndpointMiddleware<{ blogId: string }>(async (request, response) => {
      const connection = getConnection();

      await connection.transaction(async (transaction) => {
        const oldBlog = await selectBlog(transaction, request.params.blogId);
        if (oldBlog === null) {
          throw new ResourceNotFoundError({
            resourceType: "blog",
            resourceId: request.params.blogId,
          });
        }

        if (oldBlog.authorId !== request.user.id) {
          throw new ForbiddenAccessError({ userId: request.user.id });
        }

        const data = parseEditBlogStateData(request.body);

        try {
          await changeBlogState(
            transaction,
            { blogId: request.params.blogId, editorId: request.user.id },
            data.state,
          );
        } catch (error) {
          if (DataError.checkWithCode(error, "INVALID_STATE_TRANSITION")) {
            throw new APIError(400, error.code, error.message, error.data);
          } else {
            throw error;
          }
        }

        response.status(200).send({});
      });
    }),
  );
}

export default putBlogStateById;
