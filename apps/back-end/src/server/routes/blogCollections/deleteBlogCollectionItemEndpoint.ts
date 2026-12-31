import type { Router } from "express";

import { secondsToMs, UUID_REGEX_PATTERN } from "@alextheman/utility";

import { getConnection } from "src/database/connection";
import selectBlogCollection from "src/models/blogCollections/selectBlogCollection";
import removeBlogCollectionItem from "src/services/blogCollections/removeBlogCollectionItem";
import ForbiddenAccessError from "src/utility/errors/ForbiddenAccessError";
import ResourceNotFoundError from "src/utility/errors/ResourceNotFoundError";
import handleAuthenticatedEndpointMiddleware from "src/utility/handlers/handleAuthenticatedEndpointMiddleware";
import handleRateLimit from "src/utility/handlers/handleRateLimit";

function deleteBlogCollectionItemEndpoint(blogCollections: Router) {
  blogCollections.delete(
    RegExp(
      `^/(?<blogCollectionId>${UUID_REGEX_PATTERN})/items/(?<blogCollectionItemId>${UUID_REGEX_PATTERN})$`,
    ),
    handleRateLimit({
      limit: 10,
      windowMs: secondsToMs(10),
    }),
    handleAuthenticatedEndpointMiddleware<{
      blogCollectionId: string;
      blogCollectionItemId: string;
    }>(async (request, response) => {
      const connection = getConnection();
      const { blogCollectionId, blogCollectionItemId } = request.params;

      await connection.transaction(async (transaction) => {
        const blogCollection = await selectBlogCollection(transaction, blogCollectionId);
        if (blogCollection === null) {
          throw new ResourceNotFoundError({
            resourceType: "blog-collection",
            resourceId: blogCollectionId,
          });
        }

        if (blogCollection.userId !== request.user.id) {
          throw new ForbiddenAccessError({ userId: request.user.id });
        }

        const wasDeleted = await removeBlogCollectionItem(transaction, blogCollectionId, {
          blogCollectionItemId,
        });
        if (!wasDeleted) {
          throw new ResourceNotFoundError({
            resourceType: "blog-collection-item",
            resourceId: blogCollectionItemId,
          });
        }

        response.status(204).send({});
      });
    }),
  );
}

export default deleteBlogCollectionItemEndpoint;
