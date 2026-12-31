import type { Router } from "express";

import { secondsToMs } from "@alextheman/utility";
import { createBlogCollectionDataSchema, parseCreateBlogCollectionData } from "@lexicon/models";

import { getConnection } from "src/database/connection";
import createBlogCollection from "src/services/blogCollections/createBlogCollection";
import handleAuthenticatedEndpointMiddleware from "src/utility/handlers/handleAuthenticatedEndpointMiddleware";
import handleRateLimit from "src/utility/handlers/handleRateLimit";
import handleRequestBodyValidation from "src/utility/handlers/handleRequestBodyValidation";

function postBlogCollection(blogCollections: Router) {
  blogCollections.post(
    "/",
    handleRateLimit({
      limit: 10,
      windowMs: secondsToMs(10),
    }),
    handleRequestBodyValidation(createBlogCollectionDataSchema),
    handleAuthenticatedEndpointMiddleware(async (request, response) => {
      const connection = getConnection();

      const data = parseCreateBlogCollectionData(request.body);

      await connection.transaction(async (transaction) => {
        const blogCollection = await createBlogCollection(transaction, request.user.id, data);

        response.status(201).send({ id: blogCollection.id });
      });
    }),
  );
}

export default postBlogCollection;
