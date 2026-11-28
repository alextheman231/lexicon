import type { Router } from "express";

import { minutesToMs } from "@alextheman/utility";
import { endToEndAuthInsertSchema, parseEndToEndAuthInsertData } from "@lexicon/models";

import { getConnection } from "src/database/connection";
import selectUser from "src/models/users/selectUser";
import loadCookies from "src/server/routes/auth/helpers/loadCookies";
import createUserSession from "src/services/userSessions/createUserSession";
import APIError from "src/utility/errors/APIError";
import allowEnvironments from "src/utility/handlers/allowEnvironments";
import handleEndpointMiddleware from "src/utility/handlers/handleEndpointMiddleware";
import handleRateLimit from "src/utility/handlers/handleRateLimit";
import handleRequestBodyValidation from "src/utility/handlers/handleRequestBodyValidation";

function postAuthEndToEnd(auth: Router) {
  auth.post(
    "/end-to-end",
    handleRateLimit({
      windowMs: minutesToMs(15),
      limit: 10,
    }),
    allowEnvironments(["end-to-end"]),
    handleRequestBodyValidation(endToEndAuthInsertSchema),
    handleEndpointMiddleware(async (request, response) => {
      const COOKIES = loadCookies();
      const connection = getConnection();

      const session = await connection.transaction(async (transaction) => {
        const { email } = parseEndToEndAuthInsertData(request.body);

        const user = await selectUser(transaction, { email });

        if (user === null) {
          throw new APIError(
            404,
            "END_TO_END_USER_NOT_FOUND",
            "The user could not be found in the development database. If you wish to test with the provided credentials, please add it to `dev/fixtures`.",
          );
        }

        const session = await createUserSession(transaction, { userId: user.id });

        return session;
      });

      response.cookie("session", session.id, {
        ...COOKIES,
        expires: session.expiresAt,
      });

      response.status(204).send({});
    }),
  );
}

export default postAuthEndToEnd;
