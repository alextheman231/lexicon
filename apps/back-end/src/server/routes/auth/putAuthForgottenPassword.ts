import type { Router } from "express";

import { minutesToMs } from "@alextheman/utility";
import {
  EmailIdent,
  forgottenPasswordDataSchema,
  parseForgottenPasswordData,
} from "@lexicon/models";

import { getConnection } from "src/database/connection";
import selectUser from "src/models/users/selectUser";
import createEmail from "src/services/emails/createEmail";
import handleEndpointMiddleware from "src/utility/handlers/handleEndpointMiddleware";
import handleRateLimit from "src/utility/handlers/handleRateLimit";
import handleRequestBodyValidation from "src/utility/handlers/handleRequestBodyValidation";

function putAuthForgottenPassword(auth: Router) {
  auth.put(
    "/forgotten-password",
    handleRateLimit({
      limit: 10,
      windowMs: minutesToMs(15),
    }),
    handleRequestBodyValidation(forgottenPasswordDataSchema),
    handleEndpointMiddleware(async (request, response) => {
      const connection = getConnection();

      const data = parseForgottenPasswordData(request.body);

      const shouldSendResponse = await connection.transaction(async (transaction) => {
        const user = await selectUser(transaction, { email: data.email });

        if (user === null) {
          response.status(200).send({});
          return false;
        }

        await createEmail(transaction, {
          ident: EmailIdent.FORGOTTEN_PASSWORD,
          recipientId: user.id,
          sentAt: null,
          context: {
            username: user.displayName ?? user.username,
          },
        });

        return true;
      });

      if (shouldSendResponse) {
        response.status(200).send({});
      }
    }),
  );
}

export default putAuthForgottenPassword;
